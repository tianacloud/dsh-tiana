/**
 * Host-side data-plane proxy for SQLite, Git, and Function invocations.
 *
 * Uses `@tianacloud/serverless` (`createTianaFetch`) and `@libsql/client/web`
 * strictly in Host Node.js memory. Short-lived endpoint tokens are cached
 * strictly under `${accountKey}:${spaceGeneration}:${instanceId}:${endpointId}`
 * and purged immediately whenever the space switches or the user signs out.
 */
import { randomUUID } from 'node:crypto';
import { createClient } from '@libsql/client/web';
import { createTianaFetch } from '@tianacloud/serverless';
import { mgrRequest, readCliAccessToken, resolveApiOrigin } from './mgr-client.js';

const SQL_REQUEST_BYTES = 1 * 1024 * 1024;
const SQL_RESPONSE_BYTES = 8 * 1024 * 1024;
const SQL_TIMEOUT_MS = 30_000;
const INVOKE_MAX_RESPONSE_BYTES = 512 * 1024;
const TOKEN_CACHE_MARGIN_MS = 60_000;

let spaceGeneration = 1;
const tokenCache = new Map();
let cachedEndpointSuffix = null;

export function getSpaceGeneration() {
  return spaceGeneration;
}

export function clearDataPlaneTokenCache() {
  spaceGeneration += 1;
  tokenCache.clear();
}

export function getDataPlaneCacheSize() {
  return tokenCache.size;
}

/**
 * Resolve the endpoint DNS suffix from public deployment info or origin.
 */
export async function resolveEndpointHostname(endpointId, { signal, mgr = mgrRequest } = {}) {
  if (cachedEndpointSuffix === null) {
    const origin = resolveApiOrigin();
    const host = new URL(origin).hostname;
    if (host.includes('staging')) {
      cachedEndpointSuffix = 'db.service.tianacloud-staging.com';
    } else if (host.includes('internal')) {
      cachedEndpointSuffix = 'db.service.internal.tiana.com';
    } else {
      cachedEndpointSuffix = 'db.service.tianacloud.com';
    }
    try {
      const cap = await mgr('GET', '/api/v1/auth/capabilities', { publicAccess: true, signal, timeoutMs: 5000 });
      const suffix = cap?.data?.endpoint_dns_suffix ?? cap?.data?.gateway_dns_suffix;
      if (typeof suffix === 'string' && suffix.trim()) {
        cachedEndpointSuffix = suffix.trim().replace(/^\.+/, '');
      }
    } catch {
      // Keep derived suffix.
    }
  }
  return `${endpointId}.${cachedEndpointSuffix}`;
}

/**
 * Obtain or reuse a short-lived endpoint token scoped to account + spaceGeneration + instanceId + endpointId.
 */
export async function getScopedEndpointToken({
  instanceId,
  endpointId,
  label = 'DSH Console',
  ttlSeconds = 15 * 60,
  signal,
  mgr = mgrRequest,
  readToken = readCliAccessToken,
}) {
  const cred = await readToken({ allowExpiring: true });
  const accountKey = cred?.accountKey ?? 'anon';
  const gen = spaceGeneration;
  const cacheKey = `${accountKey}:${gen}:${instanceId}:${endpointId}`;
  const now = Date.now();
  const cached = tokenCache.get(cacheKey);
  if (cached && cached.expiresAt - now > TOKEN_CACHE_MARGIN_MS) {
    return cached;
  }
  if (cached) tokenCache.delete(cacheKey);

  const expiresAtSec = Math.floor(now / 1000) + ttlSeconds;
  const res = await mgr('POST', `/api/v1/instances/${encodeURIComponent(instanceId)}/endpoints/${encodeURIComponent(endpointId)}/tokens`, {
    body: {
      request_id: randomUUID(),
      name: `${label} ${new Date(now).toISOString().slice(11, 19)}`,
      expires_at: expiresAtSec,
    },
    signal,
  });
  if (!res.ok || !res.data?.token) {
    throw Object.assign(new Error(res.error?.message || '无法获取数据访问凭据，请稍后重试。'), {
      status: res.status || 503,
      code: res.error?.code || 'DATA_TOKEN_FAILED',
    });
  }
  const entry = {
    token: res.data.token,
    expiresAt: res.data.expires_at === -1 ? Infinity : Number(res.data.expires_at) * 1000,
    spaceGeneration: gen,
  };
  if (gen === spaceGeneration) {
    tokenCache.set(cacheKey, entry);
  }
  return entry;
}

/**
 * Execute one SQLite statement or read query via `@libsql/client/web` over `tiana-http`.
 */
export async function executeSqliteQuery({ instanceId, endpointId, sql, args = [], signal, mgr = mgrRequest }) {
  const startedAt = Date.now();
  const hostname = await resolveEndpointHostname(endpointId, { signal, mgr });
  const origin = `https://${hostname}`;
  const { token } = await getScopedEndpointToken({
    instanceId,
    endpointId,
    label: 'DSH SQL',
    ttlSeconds: 60 * 60,
    signal,
    mgr,
  });

  const timeout = AbortSignal.timeout(SQL_TIMEOUT_MS);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const transport = createTianaFetch({
    origin,
    tianaToken: token,
    requestBodyMode: 'buffered',
    fetch: globalThis.fetch.bind(globalThis),
  });

  const client = createClient({
    url: origin,
    intMode: 'bigint',
    concurrency: 1,
    fetch: async (input, init) => {
      const req = new Request(input, { ...init, signal: combined });
      const bytes = new Uint8Array(await req.arrayBuffer());
      if (bytes.byteLength > SQL_REQUEST_BYTES) {
        throw Object.assign(new Error('SQL 请求体超过 1 MiB 限制。'), { code: 'SQL_TOO_LARGE', status: 400 });
      }
      const resp = await transport(req.url, {
        method: req.method,
        headers: req.headers,
        body: bytes.byteLength > 0 ? bytes : undefined,
        signal: combined,
      });
      const contentLength = Number(resp.headers.get('content-length') || 0);
      if (contentLength > SQL_RESPONSE_BYTES) {
        throw Object.assign(new Error('查询结果超过 8 MiB 限制，请添加 LIMIT 缩小范围。'), { code: 'SQL_RESPONSE_TOO_LARGE', status: 413 });
      }
      return resp;
    },
  });

  try {
    const result = await client.execute({ sql, args });
    const rows = result.rows.map((row) =>
      result.columns.map((_, idx) => serializeSqlValue(row[idx])),
    );
    return {
      columns: [...result.columns],
      rows,
      rowsAffected: result.rowsAffected ?? 0,
      durationMs: Date.now() - startedAt,
    };
  } finally {
    try { client.close(); } catch { /* ignore */ }
  }
}

function serializeSqlValue(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === 'bigint') {
    return value >= Number.MIN_SAFE_INTEGER && value <= Number.MAX_SAFE_INTEGER
      ? Number(value)
      : value.toString();
  }
  if (value instanceof ArrayBuffer) {
    return { __blob: true, bytes: value.byteLength };
  }
  if (value instanceof Uint8Array) {
    return { __blob: true, bytes: value.byteLength };
  }
  return value;
}

/**
 * Proxy a read-only Git data-plane request via `tiana-http`.
 */
export async function gitDataPlaneRequest({ instanceId, endpointId, path, signal, mgr = mgrRequest }) {
  const hostname = await resolveEndpointHostname(endpointId, { signal, mgr });
  const origin = `https://${hostname}`;
  const { token } = await getScopedEndpointToken({
    instanceId,
    endpointId,
    label: 'DSH Git',
    ttlSeconds: 15 * 60,
    signal,
    mgr,
  });
  const transport = createTianaFetch({
    origin,
    tianaToken: token,
    protocol: 'tiana-http',
    fetch: globalThis.fetch.bind(globalThis),
  });
  const timeout = AbortSignal.timeout(25_000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const response = await transport(`${origin}${path}`, { method: 'GET', signal: combined });
  const text = await response.text();
  if (!response.ok) {
    let parsed = null;
    try { parsed = JSON.parse(text); } catch { /* ignore */ }
    throw Object.assign(new Error(parsed?.error?.message || parsed?.message || '读取仓库内容失败，请重试。'), {
      status: response.status,
      code: parsed?.error?.code || 'GIT_READ_FAILED',
    });
  }
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * Proxy Function source read/write via `/api/v1/functions/{id}/source-connection` and `tiana-http`.
 */
export async function functionSourceRequest({ instanceId, method = 'GET', path, body, signal, mgr = mgrRequest }) {
  const conn = await mgr('POST', `/api/v1/functions/${encodeURIComponent(instanceId)}/source-connection`, {
    body: {},
    signal,
  });
  if (!conn.ok || !conn.data?.origin || !conn.data?.token) {
    throw Object.assign(new Error(conn.error?.message || '无法连接源码仓库，请检查服务状态后重试。'), {
      status: conn.status || 503,
      code: conn.error?.code || 'SOURCE_CONNECTION_FAILED',
    });
  }
  const transport = createTianaFetch({
    origin: conn.data.origin,
    tianaToken: conn.data.token,
    protocol: 'tiana-http',
    requestBodyMode: 'buffered',
    fetch: globalThis.fetch.bind(globalThis),
  });
  const timeout = AbortSignal.timeout(30_000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const headers = body !== undefined ? { 'content-type': 'application/json' } : undefined;
  const response = await transport(`${conn.data.origin}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: combined,
  });
  const text = await response.text();
  if (!response.ok) {
    let parsed = null;
    try { parsed = JSON.parse(text); } catch { /* ignore */ }
    throw Object.assign(new Error(parsed?.error?.message || parsed?.message || '源码操作未完成，请刷新核实。'), {
      status: response.status,
      code: parsed?.error?.code || 'SOURCE_REQUEST_FAILED',
    });
  }
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

/**
 * Execute an HTTP test call against a Function instance from the Host.
 */
export async function invokeFunctionTest({
  instanceId,
  method = 'GET',
  path = '/',
  headers = {},
  body,
  customToken = '',
  signal,
  mgr = mgrRequest,
}) {
  const startedAt = Date.now();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  let origin;
  let token;

  if (customToken) {
    const inst = await mgr('GET', `/api/v1/instances/${encodeURIComponent(instanceId)}`, { signal });
    if (!inst.ok || !inst.data?.endpoint_id) {
      throw Object.assign(new Error(inst.error?.message || '服务尚未分配访问地址。'), {
        status: inst.status || 409,
        code: inst.error?.code || 'FUNCTION_NOT_READY',
      });
    }
    origin = `https://${await resolveEndpointHostname(inst.data.endpoint_id, { signal, mgr })}`;
    token = customToken;
  } else {
    const conn = await mgr('POST', `/api/v1/functions/${encodeURIComponent(instanceId)}/connection`, {
      body: {},
      signal,
    });
    if (!conn.ok || !conn.data?.origin || !conn.data?.token) {
      throw Object.assign(new Error(conn.error?.message || '无法获取服务调用凭据，请稍后重试。'), {
        status: conn.status || 503,
        code: conn.error?.code || 'FUNCTION_CONNECTION_FAILED',
      });
    }
    origin = conn.data.origin;
    token = conn.data.token;
  }

  const transport = createTianaFetch({
    origin,
    tianaToken: token,
    protocol: 'tiana-http',
    requestBodyMode: 'buffered',
    fetch: globalThis.fetch.bind(globalThis),
  });
  const timeout = AbortSignal.timeout(30_000);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
  const upper = String(method).toUpperCase();
  const response = await transport(`${origin}${normalizedPath}`, {
    method: upper,
    headers,
    body: upper === 'GET' || upper === 'HEAD' || body === undefined || body === '' ? undefined : body,
    signal: combined,
  });

  const respHeaders = {};
  for (const [k, v] of response.headers.entries()) {
    respHeaders[k] = v;
  }
  const rawBuffer = Buffer.from(await response.arrayBuffer());
  const truncated = rawBuffer.byteLength > INVOKE_MAX_RESPONSE_BYTES;
  const slice = truncated ? rawBuffer.subarray(0, INVOKE_MAX_RESPONSE_BYTES) : rawBuffer;

  return {
    status: response.status,
    statusText: response.statusText || '',
    headers: respHeaders,
    body: slice.toString('utf8'),
    truncated,
    totalBytes: rawBuffer.byteLength,
    durationMs: Date.now() - startedAt,
  };
}

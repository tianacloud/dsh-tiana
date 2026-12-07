/**
 * Host-side Fetch route registration for the 6 Tiana Console management modules:
 * 1. Backend Services (Functions)
 * 2. Databases (SQLite)
 * 3. File Storage
 * 4. Third-Party Services
 * 5. Secrets (no `init`, `connection`, or `recover`)
 * 6. Code Repositories (Git)
 */
import { randomUUID } from 'node:crypto';
import {
  BRANCH_ID_RE,
  INSTANCE_ID_RE,
  OPERATION_ID_RE,
  SECRET_KEY_RE,
  SLUG_RE,
  TOKEN_ID_RE,
  isValidSafePath,
  jsonResponse,
  mgrRequest,
  normalizeApiError,
  readJsonBody,
  resolveApiOrigin,
} from './mgr-client.js';
import {
  executeSqliteQuery,
  functionSourceRequest,
  gitDataPlaneRequest,
  invokeFunctionTest,
} from './data-plane.js';

const MAX_PROVIDER_ICON_BYTES = 1 * 1024 * 1024;
const ALLOWED_ICON_HOSTS = new Set([
  'console.tianacloud.com',
  'tianacloud.com',
  'www.tianacloud.com',
  'console.tianacloud-staging.com',
  'console.service.internal.tiana.com',
]);

function allowedProviderIconUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || rawUrl.trim() === '') return null;
  let parsed;
  try {
    const apiOrigin = resolveApiOrigin();
    parsed = rawUrl.startsWith('/') ? new URL(rawUrl, apiOrigin) : new URL(rawUrl);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  if (parsed.username !== '' || parsed.password !== '') return null;
  const apiHost = new URL(resolveApiOrigin()).hostname;
  if (
    parsed.hostname !== apiHost
    && !ALLOWED_ICON_HOSTS.has(parsed.hostname)
    && !parsed.hostname.endsWith('.tianacloud.com')
    && !parsed.hostname.endsWith('.tianacloud-staging.com')
  ) {
    return null;
  }
  return parsed.toString();
}

function wrapJson(result, extra = {}) {
  if (!result.ok) {
    return jsonResponse(200, { ok: false, status: result.status, error: result.error });
  }
  return jsonResponse(200, { ok: true, data: result.data, ...extra });
}

function badParam(code, message) {
  return jsonResponse(200, { ok: false, status: 400, error: { code, message, retryable: false } });
}

/**
 * Register all 6 console module routes on DSH `connection.fetch.register`.
 * @param {object} connection
 * @param {object} [options]
 * @returns {Array<() => Promise<void>|void>} disposers
 */
export function registerConsoleRoutes(connection, options = {}) {
  const mgr = options.mgr ?? mgrRequest;
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  const disposers = [];

  const register = (path, methods, handler) => {
    const dispose = connection.fetch.register({
      path,
      methods,
      requestBody: 'buffered',
      async fetch(request) {
        const url = new URL(request.url);
        try {
          const response = await handler({
            request,
            query: url.searchParams,
            signal: request.signal,
            method: request.method.toUpperCase(),
          });
          if (request.method.toUpperCase() === 'HEAD') {
            return new Response(null, { status: response.status, headers: response.headers });
          }
          return response;
        } catch (error) {
          if (request.signal?.aborted) {
            return new Response(null, { status: 499 });
          }
          const status = Number.isInteger(error?.status) ? error.status : 500;
          return jsonResponse(200, {
            ok: false,
            status,
            error: {
              code: error?.code || 'INTERNAL_ERROR',
              message: error instanceof Error ? error.message : '请求未完成，请稍后重试。',
              retryable: status >= 500,
            },
          });
        }
      },
    });
    if (typeof dispose === 'function') disposers.push(dispose);
  };

  const get = (path, handler) => register(path, ['GET', 'HEAD'], handler);
  const post = (path, handler) => register(path, ['POST'], handler);

  // ======================== Common ========================
  get('/api/tiana/capabilities', async ({ signal }) => {
    const res = await mgr('GET', '/api/v1/auth/capabilities', { publicAccess: true, signal });
    return wrapJson(res);
  });

  get('/api/tiana/app-types', async ({ signal }) => {
    const res = await mgr('GET', '/api/v1/app-types', { signal });
    return wrapJson(res);
  });

  get('/api/tiana/groups', async ({ query, signal }) => {
    const page = Math.max(1, Math.min(1000, Number(query.get('page') || 1) || 1));
    const pageSize = Math.max(1, Math.min(100, Number(query.get('page_size') || 50) || 50));
    const res = await mgr('GET', `/api/v1/groups?page=${page}&page_size=${pageSize}`, { signal });
    return wrapJson(res);
  });

  get('/api/tiana/usage', async ({ query, signal }) => {
    const params = new URLSearchParams();
    for (const [k, v] of query.entries()) {
      if (k === 'instance_id' || k === 'instance_ids') params.append(k, v);
    }
    const qs = params.toString();
    const res = await mgr('GET', `/api/v1/usage${qs ? `?${qs}` : ''}`, { signal });
    return wrapJson(res);
  });

  get('/api/tiana/jobs/detail', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!/^\d{1,20}$/.test(id)) return badParam('INVALID_JOB_ID', '无效的任务编号。');
    const res = await mgr('GET', `/api/v1/jobs/${id}`, { signal });
    return wrapJson(res);
  });

  post('/api/tiana/jobs/retry', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!/^\d{1,20}$/.test(id)) return badParam('INVALID_JOB_ID', '无效的任务编号。');
    const res = await mgr('POST', `/api/v1/jobs/${id}/retry`, {
      body: { request_id: typeof body.request_id === 'string' && body.request_id ? body.request_id : randomUUID() },
      signal,
    });
    return wrapJson(res);
  });

  // ======================== Instances (Shared) ========================
  get('/api/tiana/instances', async ({ query, signal }) => {
    const params = new URLSearchParams();
    for (const key of ['page', 'page_size', 'product_family', 'engine', 'search', 'state', 'group_id']) {
      const value = query.get(key);
      if (value !== null && value !== '') params.set(key, value);
    }
    const res = await mgr('GET', `/api/v1/instances?${params.toString()}`, { signal });
    return wrapJson(res);
  });

  post('/api/tiana/instances/create', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const payload = { ...body, request_id: body.request_id || randomUUID() };
    const res = await mgr('POST', '/api/v1/instances', { body: payload, signal });
    return wrapJson(res);
  });

  get('/api/tiana/instances/detail', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的实例编号。');
    const res = await mgr('GET', `/api/v1/instances/${encodeURIComponent(id)}`, { signal });
    if (!res.ok) return wrapJson(res);
    const revision = res.headers?.get?.('etag') || String(res.data?.product_revision ?? '');
    return jsonResponse(200, { ok: true, data: { instance: res.data, revision } });
  });

  post('/api/tiana/instances/edit', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的实例编号。');
    const headers = {};
    if (typeof body.revision === 'string' && body.revision) {
      headers['If-Match'] = body.revision;
    }
    const patch = {};
    if (typeof body.display_name === 'string') patch.display_name = body.display_name;
    if (typeof body.notes === 'string') patch.notes = body.notes;
    const res = await mgr('PATCH', `/api/v1/instances/${encodeURIComponent(id)}`, { body: patch, headers, signal });
    if (!res.ok) return wrapJson(res);
    const revision = res.headers?.get?.('etag') || String(res.data?.product_revision ?? '');
    return jsonResponse(200, { ok: true, data: { instance: res.data, revision } });
  });

  post('/api/tiana/instances/enabled', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id) || typeof body.enabled !== 'boolean') {
      return badParam('INVALID_INPUT', '请提供有效的实例编号与启停状态。');
    }
    const res = await mgr('POST', `/api/v1/instances/${encodeURIComponent(id)}/enabled`, {
      body: { enabled: body.enabled },
      signal,
    });
    return wrapJson(res);
  });

  post('/api/tiana/instances/delete', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的实例编号。');
    const payload = { request_id: body.request_id || randomUUID() };
    if (typeof body.delete_git === 'boolean') payload.delete_git = body.delete_git;
    const res = await mgr('DELETE', `/api/v1/instances/${encodeURIComponent(id)}`, { body: payload, signal });
    return wrapJson(res);
  });

  post('/api/tiana/instances/group', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的实例编号。');
    const res = await mgr('PUT', `/api/v1/instances/${encodeURIComponent(id)}/group`, {
      body: { request_id: body.request_id || randomUUID(), group_id: String(body.group_id ?? '') },
      signal,
    });
    return wrapJson(res);
  });

  get('/api/tiana/instances/operation', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const op = query.get('op') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !OPERATION_ID_RE.test(op)) return badParam('INVALID_OPERATION', '无效的操作编号。');
    const res = await mgr('GET', `/api/v1/instances/${encodeURIComponent(id)}/operations/${encodeURIComponent(op)}`, { signal });
    return wrapJson(res);
  });

  get('/api/tiana/instances/usage', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的实例编号。');
    const page = Math.max(1, Number(query.get('page') || 1) || 1);
    const res = await mgr('GET', `/api/v1/instances/${encodeURIComponent(id)}/usage?page=${page}&page_size=20`, { signal });
    return wrapJson(res);
  });

  get('/api/tiana/instances/metrics', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const branch = query.get('branch') ?? 'main';
    const range = Math.max(300, Math.min(7 * 86400, Number(query.get('range_seconds') || 3600) || 3600));
    if (!INSTANCE_ID_RE.test(id) || !BRANCH_ID_RE.test(branch)) return badParam('INVALID_METRICS_QUERY', '无效的监控查询参数。');
    const params = new URLSearchParams({ branch, range_seconds: String(range), step: 'auto' });
    const res = await mgr('GET', `/api/v1/instances/${encodeURIComponent(id)}/metrics?${params}`, { signal });
    return wrapJson(res);
  });

  const tokenBasePath = (id, endpointId) =>
    endpointId
      ? `/api/v1/instances/${encodeURIComponent(id)}/endpoints/${encodeURIComponent(endpointId)}/tokens`
      : `/api/v1/instances/${encodeURIComponent(id)}/tokens`;

  get('/api/tiana/tokens', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const ep = query.get('endpoint_id') ?? '';
    if (!INSTANCE_ID_RE.test(id) || (ep && !INSTANCE_ID_RE.test(ep))) return badParam('INVALID_TOKEN_SCOPE', '无效的访问凭据范围。');
    const page = Math.max(1, Number(query.get('page') || 1) || 1);
    const res = await mgr('GET', `${tokenBasePath(id, ep)}?page=${page}&page_size=20`, { signal });
    return wrapJson(res);
  });

  post('/api/tiana/tokens/create', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    const ep = String(body.endpoint_id ?? '');
    if (!INSTANCE_ID_RE.test(id) || (ep && !INSTANCE_ID_RE.test(ep))) return badParam('INVALID_TOKEN_SCOPE', '无效的访问凭据范围。');
    const res = await mgr('POST', tokenBasePath(id, ep), {
      body: {
        request_id: body.request_id || randomUUID(),
        name: String(body.name ?? '').trim(),
        expires_at: Number(body.expires_at ?? -1),
      },
      signal,
    });
    return wrapJson(res);
  });

  post('/api/tiana/tokens/revoke', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    const ep = String(body.endpoint_id ?? '');
    const tokenId = String(body.token_id ?? '');
    if (!INSTANCE_ID_RE.test(id) || (ep && !INSTANCE_ID_RE.test(ep)) || !TOKEN_ID_RE.test(tokenId)) {
      return badParam('INVALID_TOKEN_ID', '无效的访问凭据编号。');
    }
    const res = await mgr('PATCH', `${tokenBasePath(id, ep)}/${encodeURIComponent(tokenId)}`, {
      body: { request_id: body.request_id || randomUUID() },
      signal,
    });
    return wrapJson(res);
  });

  // ======================== 1. Backend Services (Functions) ========================
  get('/api/tiana/functions/detail', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}`, { signal }));
  });

  get('/api/tiana/functions/release', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/release`, { signal }));
  });

  get('/api/tiana/functions/runtime', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/runtime`, { signal }));
  });

  post('/api/tiana/functions/sleep', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('POST', `/api/v1/functions/${encodeURIComponent(id)}/sleep`, {
      body: { mode: body.mode || 'none' },
      signal,
    }));
  });

  get('/api/tiana/functions/builds', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    const params = new URLSearchParams({ page_size: '20' });
    const before = query.get('before');
    if (before) params.set('before', before);
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/builds?${params}`, { signal }));
  });

  post('/api/tiana/functions/builds/submit', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id) || typeof body.source_commit !== 'string' || !body.source_commit) {
      return badParam('INVALID_BUILD_REQUEST', '请提供有效的构建版本。');
    }
    return wrapJson(await mgr('POST', `/api/v1/functions/${encodeURIComponent(id)}/builds`, {
      body: { source_commit: body.source_commit, request_id: body.request_id || randomUUID() },
      signal,
    }));
  });

  get('/api/tiana/functions/builds/logs', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const sub = query.get('submission') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !OPERATION_ID_RE.test(sub)) return badParam('INVALID_BUILD_ID', '无效的构建编号。');
    const res = await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/builds/${encodeURIComponent(sub)}/logs`, {
      responseType: 'text',
      signal,
    });
    if (!res.ok) return wrapJson(res);
    return jsonResponse(200, {
      ok: true,
      data: {
        text: res.data ?? '',
        droppedBytes: res.headers?.get?.('x-tiana-dropped-log-bytes') || '0',
      },
    });
  });

  post('/api/tiana/functions/builds/delete-artifact', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    const sub = String(body.submission ?? '');
    if (!INSTANCE_ID_RE.test(id) || !OPERATION_ID_RE.test(sub)) return badParam('INVALID_BUILD_ID', '无效的构建编号。');
    return wrapJson(await mgr('DELETE', `/api/v1/functions/${encodeURIComponent(id)}/builds/${encodeURIComponent(sub)}/artifact`, {
      body: { request_id: body.request_id || randomUUID() },
      signal,
    }));
  });

  get('/api/tiana/functions/runtime-logs', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    const params = new URLSearchParams();
    for (const k of ['start', 'end', 'stream', 'cursor']) {
      const v = query.get(k);
      if (v) params.set(k, v);
    }
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/runtime-logs?${params}`, { signal }));
  });

  get('/api/tiana/functions/parameters', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/parameters`, { signal }));
  });

  post('/api/tiana/functions/parameters/save', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id) || !body.parameters || typeof body.parameters !== 'object') {
      return badParam('INVALID_PARAMETERS', '参数格式无效。');
    }
    return wrapJson(await mgr('PUT', `/api/v1/functions/${encodeURIComponent(id)}/parameters`, {
      body: { parameters: body.parameters },
      signal,
    }));
  });

  post('/api/tiana/functions/parameters/apply', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('POST', `/api/v1/functions/${encodeURIComponent(id)}/parameters/apply`, { body: {}, signal }));
  });

  get('/api/tiana/functions/cors', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/cors`, { signal }));
  });

  post('/api/tiana/functions/cors/save', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id) || !body.cors) return badParam('INVALID_CORS', '跨域配置格式无效。');
    return wrapJson(await mgr('PUT', `/api/v1/functions/${encodeURIComponent(id)}/cors`, {
      body: { cors: body.cors },
      signal,
    }));
  });

  get('/api/tiana/functions/service-config', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('GET', `/api/v1/functions/${encodeURIComponent(id)}/service-config`, { signal }));
  });

  post('/api/tiana/functions/service-config/save', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的服务编号。');
    return wrapJson(await mgr('PUT', `/api/v1/functions/${encodeURIComponent(id)}/service-config`, {
      body: {
        port_health_check: Boolean(body.port_health_check),
        max_requests: body.max_requests === null || body.max_requests === undefined ? null : Number(body.max_requests),
        max_connections: body.max_connections === null || body.max_connections === undefined ? null : Number(body.max_connections),
        expected_config_revision: String(body.expected_config_revision ?? ''),
      },
      signal,
    }));
  });

  get('/api/tiana/functions/source/list', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const ref = query.get('ref') ?? 'main';
    const path = query.get('path') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !isValidSafePath(path)) return badParam('INVALID_SOURCE_QUERY', '无效的源码路径。');
    const qs = new URLSearchParams({ ref });
    if (path) qs.set('path', path);
    const data = await functionSourceRequest({ instanceId: id, method: 'GET', path: `/api/tree?${qs}`, signal, mgr });
    return jsonResponse(200, { ok: true, data });
  });

  get('/api/tiana/functions/source/file', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const ref = query.get('ref') ?? 'main';
    const path = query.get('path') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !path || !isValidSafePath(path)) return badParam('INVALID_SOURCE_PATH', '无效的文件路径。');
    const qs = new URLSearchParams({ ref, path });
    const data = await functionSourceRequest({ instanceId: id, method: 'GET', path: `/api/blob?${qs}`, signal, mgr });
    return jsonResponse(200, { ok: true, data });
  });

  post('/api/tiana/functions/source/save', async ({ request, signal }) => {
    const body = await readJsonBody(request, 4 * 1024 * 1024);
    const id = String(body.id ?? '');
    if (!INSTANCE_ID_RE.test(id) || !body.files || typeof body.files !== 'object') {
      return badParam('INVALID_SOURCE_SAVE', '无效的源码保存请求。');
    }
    for (const filePath of Object.keys(body.files)) {
      if (!isValidSafePath(filePath)) return badParam('INVALID_SOURCE_PATH', '源码文件路径包含非法字符。');
    }
    const data = await functionSourceRequest({
      instanceId: id,
      method: 'POST',
      path: '/api/commit',
      body: {
        branch: 'main',
        parent: body.parent || undefined,
        message: body.message || 'Update function source from DSH',
        files: body.files,
      },
      signal,
      mgr,
    });
    return jsonResponse(200, { ok: true, data });
  });

  post('/api/tiana/functions/invoke', async ({ request, signal }) => {
    const body = await readJsonBody(request, 2 * 1024 * 1024);
    const id = String(body.id ?? '');
    const method = String(body.method ?? 'GET').toUpperCase();
    if (!INSTANCE_ID_RE.test(id) || !['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'].includes(method)) {
      return badParam('INVALID_INVOKE', '无效的调用测试参数。');
    }
    const data = await invokeFunctionTest({
      instanceId: id,
      method,
      path: String(body.path ?? '/'),
      headers: body.headers && typeof body.headers === 'object' ? body.headers : {},
      body: typeof body.body === 'string' ? body.body : undefined,
      customToken: typeof body.custom_token === 'string' ? body.custom_token.trim() : '',
      signal,
      mgr,
    });
    return jsonResponse(200, { ok: true, data });
  });

  // ======================== 2. Databases (SQLite) ========================
  get('/api/tiana/branches', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    if (!INSTANCE_ID_RE.test(id)) return badParam('INVALID_INSTANCE_ID', '无效的数据库编号。');
    const params = new URLSearchParams();
    if (query.get('after')) params.set('after', query.get('after'));
    if (query.get('search')) params.set('search', query.get('search'));
    return wrapJson(await mgr('GET', `/api/v1/instances/${encodeURIComponent(id)}/branches?${params}`, { signal }));
  });

  get('/api/tiana/branches/history', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const branchId = query.get('branch_id') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !BRANCH_ID_RE.test(branchId)) return badParam('INVALID_BRANCH', '无效的分支编号。');
    return wrapJson(await mgr('GET', `/api/v1/instances/${encodeURIComponent(id)}/branches/${encodeURIComponent(branchId)}/history`, { signal }));
  });

  get('/api/tiana/branches/usage', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const branchId = query.get('branch_id') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !BRANCH_ID_RE.test(branchId)) return badParam('INVALID_BRANCH', '无效的分支编号。');
    return wrapJson(await mgr('GET', `/api/v1/instances/${encodeURIComponent(id)}/branches/${encodeURIComponent(branchId)}/usage`, { signal }));
  });

  post('/api/tiana/branches/command', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    const branchId = String(body.branch_id ?? '');
    const action = String(body.action ?? '');
    const allowed = ['children', 'reset', 'rename', 'protection', 'expiry', 'timeline', 'delete'];
    if (!INSTANCE_ID_RE.test(id) || !BRANCH_ID_RE.test(branchId) || !allowed.includes(action)) {
      return badParam('INVALID_BRANCH_COMMAND', '无效的分支操作。');
    }
    const base = `/api/v1/instances/${encodeURIComponent(id)}/branches/${encodeURIComponent(branchId)}`;
    if (action === 'delete') {
      return wrapJson(await mgr('DELETE', base, { signal }));
    }
    const payload = { ...body };
    delete payload.id;
    delete payload.branch_id;
    delete payload.action;
    return wrapJson(await mgr('POST', `${base}/${action}`, { body: payload, signal }));
  });

  post('/api/tiana/databases/query', async ({ request, signal }) => {
    const body = await readJsonBody(request, 1 * 1024 * 1024);
    const id = String(body.id ?? '');
    const endpointId = String(body.endpoint_id ?? '');
    const sql = typeof body.sql === 'string' ? body.sql.trim() : '';
    if (!INSTANCE_ID_RE.test(id) || !INSTANCE_ID_RE.test(endpointId) || !sql) {
      return badParam('INVALID_SQL_REQUEST', '请提供有效的数据库信息与 SQL 语句。');
    }
    const data = await executeSqliteQuery({
      instanceId: id,
      endpointId,
      sql,
      args: Array.isArray(body.args) ? body.args : [],
      signal,
      mgr,
    });
    return jsonResponse(200, { ok: true, data });
  });

  // ======================== 3. File Storage ========================
  get('/api/tiana/files/capabilities', async ({ signal }) => {
    return wrapJson(await mgr('GET', '/api/v1/files/capabilities', { signal }));
  });

  get('/api/tiana/files/list', async ({ query, signal }) => {
    const path = query.get('path') ?? '';
    if (!isValidSafePath(path)) return badParam('FILE_PATH', '无效的目录路径。');
    const params = new URLSearchParams({ include_empty_directories: 'true' });
    if (path) params.set('path', path);
    if (query.get('cursor')) params.set('cursor', query.get('cursor'));
    return wrapJson(await mgr('GET', `/api/v1/files/list?${params}`, { signal }));
  });

  post('/api/tiana/files/directories', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const path = String(body.path ?? '');
    if (!path || !path.endsWith('/') || !isValidSafePath(path)) return badParam('FILE_PATH', '文件夹名称无效。');
    return wrapJson(await mgr('POST', '/api/v1/files/directories', { body: { path }, signal }));
  });

  post('/api/tiana/files/upload', async ({ request, signal }) => {
    const form = await request.formData();
    const file = form.get('file');
    const path = String(form.get('path') ?? '');
    const overwrite = form.get('overwrite') === 'true';
    const requestId = String(form.get('request_id') || randomUUID());
    if (!(file instanceof Blob) || !path || path.endsWith('/') || !isValidSafePath(path)) {
      return badParam('FILE_PATH', '上传文件路径或文件内容无效。');
    }
    if (overwrite) {
      await mgr('DELETE', `/api/v1/files/object?path=${encodeURIComponent(path)}`, {
        body: { request_id: randomUUID() },
        signal,
      });
    }
    const prepared = await mgr('POST', '/api/v1/files/uploads', {
      body: {
        path,
        size: file.size,
        content_type: file.type || 'application/octet-stream',
        request_id: requestId,
      },
      signal,
    });
    if (!prepared.ok) return wrapJson(prepared);

    const uploadId = prepared.data?.id ?? prepared.data?.upload_id;
    const uploadUrl = prepared.data?.url ?? prepared.data?.upload_url;
    const fields = prepared.data?.fields ?? {};
    if (!uploadId || !uploadUrl) {
      return jsonResponse(200, { ok: false, status: 502, error: normalizeApiError(502, null, '上传通道初始化失败，请重试。') });
    }

    const postForm = new FormData();
    for (const [k, v] of Object.entries(fields)) {
      postForm.append(k, String(v));
    }
    postForm.append('file', file, path.split('/').at(-1) || 'upload.bin');

    const upResp = await fetchImpl(uploadUrl, { method: 'POST', body: postForm, signal });
    if (!upResp.ok) {
      return jsonResponse(200, {
        ok: false,
        status: upResp.status,
        uploadId,
        error: { code: 'FILE_UPLOAD_FAILED', message: '文件传输未完成，可点击“检查上传结果”核实。', retryable: true },
      });
    }

    const completed = await mgr('POST', `/api/v1/files/uploads/${encodeURIComponent(uploadId)}/complete`, {
      body: {},
      signal,
    });
    if (!completed.ok) {
      return jsonResponse(200, {
        ok: false,
        status: completed.status,
        uploadId,
        error: { code: 'FILE_COMPLETE_UNCERTAIN', message: '上传完成确认失败，请检查上传结果。', retryable: true },
      });
    }
    return jsonResponse(200, { ok: true, data: { uploadId, ...completed.data } });
  });

  post('/api/tiana/files/upload-check', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const uploadId = String(body.upload_id ?? '');
    if (!OPERATION_ID_RE.test(uploadId)) return badParam('INVALID_UPLOAD_ID', '无效的上传任务编号。');
    const statusRes = await mgr('GET', `/api/v1/files/uploads/${encodeURIComponent(uploadId)}`, { signal });
    if (!statusRes.ok) return wrapJson(statusRes);
    if (!statusRes.data?.completed && !statusRes.data?.cancelled) {
      return wrapJson(await mgr('POST', `/api/v1/files/uploads/${encodeURIComponent(uploadId)}/complete`, { body: {}, signal }));
    }
    return wrapJson(statusRes);
  });

  post('/api/tiana/files/upload-cancel', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const uploadId = String(body.upload_id ?? '');
    if (!OPERATION_ID_RE.test(uploadId)) return badParam('INVALID_UPLOAD_ID', '无效的上传任务编号。');
    return wrapJson(await mgr('POST', `/api/v1/files/uploads/${encodeURIComponent(uploadId)}/cancel`, { body: {}, signal }));
  });

  get('/api/tiana/files/content', async ({ query, signal }) => {
    const path = query.get('path') ?? '';
    const download = query.get('download') === '1';
    if (!path || path.endsWith('/') || !isValidSafePath(path)) {
      return new Response('Invalid file path', { status: 400 });
    }
    const grant = await mgr('POST', '/api/v1/files/read-grant', { body: { path }, signal });
    if (!grant.ok || !grant.data?.url) {
      return jsonResponse(grant.status || 502, { ok: false, error: grant.error || normalizeApiError(502, null) });
    }
    const upstream = await fetchImpl(grant.data.url, {
      headers: grant.data.headers && typeof grant.data.headers === 'object' ? grant.data.headers : undefined,
      signal,
    });
    if (!upstream.ok) {
      return new Response(null, { status: upstream.status });
    }
    const filename = path.split('/').at(-1) || 'download';
    const headers = {
      'content-type': upstream.headers.get('content-type') || 'application/octet-stream',
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'none'; sandbox",
      'cross-origin-resource-policy': 'same-origin',
    };
    if (download) {
      headers['content-disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`;
    }
    return new Response(upstream.body, { status: 200, headers });
  });

  post('/api/tiana/files/delete', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const path = String(body.path ?? '');
    if (!path || !isValidSafePath(path)) return badParam('FILE_PATH', '无效的文件路径。');
    return wrapJson(await mgr('DELETE', `/api/v1/files/object?path=${encodeURIComponent(path)}`, {
      body: { request_id: body.request_id || randomUUID() },
      signal,
    }));
  });

  // ======================== 4. Third-Party Services ========================
  get('/api/tiana/third-party/catalog', async ({ signal }) => {
    return wrapJson(await mgr('GET', '/api/v1/third-party-service/catalog', { signal }));
  });

  get('/api/tiana/third-party/docs', async ({ query, signal }) => {
    const slug = query.get('slug') ?? '';
    if (!SLUG_RE.test(slug)) return badParam('INVALID_SLUG', '无效的 API 标识。');
    return wrapJson(await mgr('GET', `/api/v1/third-party-service/apis/${encodeURIComponent(slug)}/docs`, { signal }));
  });

  get('/api/tiana/third-party/provider-icon', async ({ query, signal }) => {
    const targetUrl = allowedProviderIconUrl(query.get('url') ?? '');
    if (!targetUrl) {
      return new Response(null, { status: 400, headers: { 'x-content-type-options': 'nosniff' } });
    }
    const timeout = AbortSignal.timeout(15_000);
    const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
    const response = await fetchImpl(targetUrl, {
      headers: { accept: 'image/svg+xml,image/png,image/webp,image/*' },
      signal: combined,
      redirect: 'manual',
    });
    if (!response.ok) {
      return new Response(null, { status: 404, headers: { 'x-content-type-options': 'nosniff' } });
    }
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (!contentType.startsWith('image/')) {
      return new Response(null, { status: 415, headers: { 'x-content-type-options': 'nosniff' } });
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length === 0 || buffer.length > MAX_PROVIDER_ICON_BYTES) {
      return new Response(null, { status: 413, headers: { 'x-content-type-options': 'nosniff' } });
    }
    return new Response(buffer, {
      status: 200,
      headers: {
        'content-type': contentType,
        'content-length': String(buffer.length),
        'cache-control': 'private, max-age=3600',
        'content-security-policy': "default-src 'none'; sandbox",
        'x-content-type-options': 'nosniff',
        'cross-origin-resource-policy': 'same-origin',
      },
    });
  });

  post('/api/tiana/third-party/category', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const slug = String(body.slug ?? '');
    if (!SLUG_RE.test(slug) || typeof body.enabled !== 'boolean') {
      return badParam('INVALID_CATEGORY', '无效的服务分类参数。');
    }
    return wrapJson(await mgr('PUT', `/api/v1/third-party-service/categories/${encodeURIComponent(slug)}`, {
      body: { enabled: body.enabled },
      signal,
    }));
  });

  get('/api/tiana/third-party/keys', async ({ signal }) => {
    return wrapJson(await mgr('GET', '/api/v1/third-party-service/keys', { signal }));
  });

  post('/api/tiana/third-party/keys/create', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const name = String(body.name ?? '').trim();
    if (!name) return badParam('INVALID_KEY_NAME', '请输入 API Key 名称。');
    return wrapJson(await mgr('POST', '/api/v1/third-party-service/keys', { body: { name }, signal }));
  });

  post('/api/tiana/third-party/keys/revoke', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const id = String(body.id ?? '');
    if (!/^[A-Za-z0-9_-]{1,64}$/.test(id)) return badParam('INVALID_KEY_ID', '无效的 API Key 编号。');
    return wrapJson(await mgr('DELETE', `/api/v1/third-party-service/keys/${encodeURIComponent(id)}`, { signal }));
  });

  // ======================== 5. Secrets (No init / connection / recover) ========================
  get('/api/tiana/secrets/details', async ({ signal }) => {
    return wrapJson(await mgr('GET', '/api/v1/secrets-store', { signal }));
  });

  get('/api/tiana/secrets/list', async ({ query, signal }) => {
    const params = new URLSearchParams();
    if (query.get('keyword')) params.set('keyword', query.get('keyword'));
    if (query.get('after')) params.set('after', query.get('after'));
    const pageSize = Math.max(1, Math.min(100, Number(query.get('page_size') || 50) || 50));
    params.set('page_size', String(pageSize));
    return wrapJson(await mgr('GET', `/api/v1/secrets-store/secrets?${params}`, { signal }));
  });

  post('/api/tiana/secrets/set', async ({ request, signal }) => {
    const body = await readJsonBody(request, 2 * 1024 * 1024);
    const key = String(body.key ?? '');
    if (!SECRET_KEY_RE.test(key) || key.includes('..') || key.startsWith('/') || key.endsWith('/') || typeof body.value !== 'string') {
      return badParam('INVALID_SECRET_KEY', '密钥名称仅支持小写字母、数字、下划线、短横线和斜杠。');
    }
    const encodedKey = key.split('/').map(encodeURIComponent).join('/');
    return wrapJson(await mgr('PUT', `/api/v1/secrets-store/secrets/${encodedKey}`, {
      body: { value: body.value },
      signal,
    }));
  });

  post('/api/tiana/secrets/remove', async ({ request, signal }) => {
    const body = await readJsonBody(request);
    const key = String(body.key ?? '');
    if (!SECRET_KEY_RE.test(key) || key.includes('..') || key.startsWith('/') || key.endsWith('/')) {
      return badParam('INVALID_SECRET_KEY', '无效的密钥名称。');
    }
    const encodedKey = key.split('/').map(encodeURIComponent).join('/');
    return wrapJson(await mgr('DELETE', `/api/v1/secrets-store/secrets/${encodedKey}`, { signal }));
  });

  // ======================== 6. Code Repositories (Git) ========================
  get('/api/tiana/git/refs', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const ep = query.get('endpoint_id') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !INSTANCE_ID_RE.test(ep)) return badParam('INVALID_REPO', '无效的代码仓库编号。');
    const data = await gitDataPlaneRequest({ instanceId: id, endpointId: ep, path: '/api/refs', signal, mgr });
    return jsonResponse(200, { ok: true, data });
  });

  get('/api/tiana/git/tree', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const ep = query.get('endpoint_id') ?? '';
    const ref = query.get('ref') ?? 'main';
    const path = query.get('path') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !INSTANCE_ID_RE.test(ep) || !isValidSafePath(path)) {
      return badParam('INVALID_REPO_PATH', '无效的仓库目录路径。');
    }
    const qs = new URLSearchParams({ ref });
    if (path) qs.set('path', path);
    const data = await gitDataPlaneRequest({ instanceId: id, endpointId: ep, path: `/api/tree?${qs}`, signal, mgr });
    return jsonResponse(200, { ok: true, data });
  });

  get('/api/tiana/git/blob', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const ep = query.get('endpoint_id') ?? '';
    const ref = query.get('ref') ?? 'main';
    const path = query.get('path') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !INSTANCE_ID_RE.test(ep) || !path || !isValidSafePath(path)) {
      return badParam('INVALID_REPO_PATH', '无效的仓库文件路径。');
    }
    const qs = new URLSearchParams({ ref, path });
    const data = await gitDataPlaneRequest({ instanceId: id, endpointId: ep, path: `/api/blob?${qs}`, signal, mgr });
    return jsonResponse(200, { ok: true, data });
  });

  get('/api/tiana/git/commits', async ({ query, signal }) => {
    const id = query.get('id') ?? '';
    const ep = query.get('endpoint_id') ?? '';
    const ref = query.get('ref') ?? 'main';
    const after = query.get('after') ?? '';
    if (!INSTANCE_ID_RE.test(id) || !INSTANCE_ID_RE.test(ep)) return badParam('INVALID_REPO', '无效的代码仓库编号。');
    const qs = new URLSearchParams({ ref, limit: '20' });
    if (after) qs.set('after', after);
    const data = await gitDataPlaneRequest({ instanceId: id, endpointId: ep, path: `/api/commits?${qs}`, signal, mgr });
    return jsonResponse(200, { ok: true, data });
  });

  return disposers;
}

/**
 * Host-side authenticated HTTP client for Tiana Cloud management APIs.
 *
 * Reads only the CLI access token from `~/.config/tiana/credentials.json`
 * (never touches refresh tokens) and refreshes via single-flight `tiana status`
 * when expired or on a 401 for safe read requests. Mutations are never
 * automatically replayed.
 */
import { lstat, readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { resolveTianaEnv, runCommand, tianaCommand } from '../install.js';

export const DEFAULT_API_ORIGIN = 'https://console.tianacloud.com';
const DEFAULT_TIMEOUT_MS = 30_000;
const REFRESH_TIMEOUT_MS = 15_000;
const MAX_RESPONSE_BYTES = 8 * 1024 * 1024;
const TOKEN_REFRESH_MARGIN_MS = 60_000;

export const INSTANCE_ID_RE = /^[A-Za-z0-9_-]{3,128}$/;
export const BRANCH_ID_RE = /^[A-Za-z0-9_.-]{1,128}$/;
export const TOKEN_ID_RE = /^[A-Za-z0-9_-]{3,128}$/;
export const OPERATION_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
export const SLUG_RE = /^[a-z0-9][a-z0-9._-]{0,127}$/i;
export const SECRET_KEY_RE = /^[a-z0-9_/-]{1,256}$/;

let refreshInFlight = null;

/**
 * Resolve the Tiana API origin from `TIANA_API_ORIGIN` or default.
 * @returns {string} normalized HTTP(S) origin without trailing slash.
 */
export function resolveApiOrigin() {
  const configured = typeof process.env.TIANA_API_ORIGIN === 'string'
    ? process.env.TIANA_API_ORIGIN.trim()
    : '';
  if (configured === '') return DEFAULT_API_ORIGIN;
  let url;
  try {
    url = new URL(configured);
  } catch {
    throw new Error('TIANA_API_ORIGIN must be a valid HTTP(S) origin.');
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('TIANA_API_ORIGIN must use http or https.');
  }
  if (url.username !== '' || url.password !== '' || url.pathname !== '/' || url.search !== '' || url.hash !== '') {
    throw new Error('TIANA_API_ORIGIN must be an origin without path, credentials, query or fragment.');
  }
  return url.origin;
}

export function cliCredentialPath() {
  const configured = typeof process.env.XDG_CONFIG_HOME === 'string'
    ? process.env.XDG_CONFIG_HOME.trim()
    : '';
  const root = configured !== '' ? configured : join(homedir(), '.config');
  return join(root, 'tiana', 'credentials.json');
}

/**
 * Read the CLI access token without ever exposing refresh tokens.
 * @returns {Promise<{accessToken: string, expiresAt: number, accountKey: string}|null>}
 */
export async function readCliAccessToken({ allowExpiring = false } = {}) {
  const path = cliCredentialPath();
  let st;
  try {
    st = await lstat(path);
  } catch {
    return null;
  }
  if (!st.isFile() || st.isSymbolicLink()) return null;
  if (process.platform !== 'win32' && (st.mode & 0o077) !== 0) return null;
  let parsed;
  try {
    parsed = JSON.parse(await readFile(path, 'utf8'));
  } catch {
    return null;
  }
  const origin = resolveApiOrigin();
  const credentials = parsed?.credentials;
  const entry = credentials?.[origin] ?? credentials?.[`${origin}/`];
  const token = entry?.access_token;
  if (typeof token !== 'string' || token.length === 0) return null;
  if (entry?.token_type !== undefined && entry.token_type !== 'Bearer') return null;
  const expiresAt = Date.parse(entry?.expires_at);
  if (!Number.isFinite(expiresAt)) return null;
  const margin = allowExpiring ? 0 : TOKEN_REFRESH_MARGIN_MS;
  if (expiresAt <= Date.now() + margin) return null;
  const accountKey = typeof entry?.user_id === 'string' && entry.user_id
    ? `${entry.user_id}:${entry.tenant_id ?? ''}`
    : `tok:${token.slice(0, 12)}`;
  return { accessToken: token, expiresAt, accountKey };
}

/**
 * Refresh credentials by invoking `tiana status --json` in single-flight mode.
 * @param {object} [options]
 * @param {AbortSignal} [options.signal]
 * @param {typeof runCommand} [options.run]
 * @returns {Promise<boolean>}
 */
export async function refreshCliSession({ signal, run = runCommand } = {}) {
  if (refreshInFlight !== null) {
    return refreshInFlight;
  }
  refreshInFlight = (async () => {
    try {
      const env = run === runCommand
        ? await resolveTianaEnv({ env: process.env, signal })
        : { ...process.env, TIANA_FROM: 'dsh' };
      const result = await run(tianaCommand(), ['status', '--json'], {
        env,
        timeoutMs: REFRESH_TIMEOUT_MS,
        signal,
      });
      return result.code === 0;
    } catch {
      return false;
    }
  })().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

export function normalizeApiError(status, payload, fallbackMessage = '请求未完成，请稍后重试。') {
  const errObj = payload && typeof payload === 'object' && payload.error && typeof payload.error === 'object'
    ? payload.error
    : payload;
  const code = typeof errObj?.code === 'string' && errObj.code ? errObj.code : httpErrorCode(status);
  const rawMessage = typeof errObj?.message === 'string' && errObj.message.trim()
    ? errObj.message.trim()
    : '';
  const friendly = FRIENDLY_ERROR_MAP[code];
  const message = friendly ?? (rawMessage && !containsInternalJargon(rawMessage) ? rawMessage : defaultErrorMessage(status, fallbackMessage));
  return {
    code,
    message,
    status,
    retryable: status >= 500 || status === 429 || status === 408 || errObj?.retryable === true,
  };
}

const FRIENDLY_ERROR_MAP = {
  AUTH_REQUIRED: '登录已过期，请重新登录。',
  UNAUTHENTICATED: '登录已过期，请重新登录。',
  AUTHENTICATION_REQUIRED: '登录已过期，请重新登录。',
  FORBIDDEN: '当前账号无权执行此操作。',
  NOT_FOUND: '请求的资源不存在或已被删除。',
  CONFLICT: '资源状态已变更，请刷新后核对再试。',
  SECRETS_NOT_INITIALIZED: '当前空间尚未启用密钥库。',
  SECRETS_NOT_READY: '密钥库尚未就绪，请稍后刷新状态。',
  SECRET_NOT_EXIST: '密钥不存在，请刷新列表核实。',
  RESULT_UNKNOWN: '操作结果未确认，请先刷新核实后再决定是否重试。',
  CONSOLE_REQUIRED: '该操作受安全策略保护，请前往 Tiana Console 完成。',
  FILE_EXISTS: '该路径已存在同名文件。',
  FILE_QUOTA: '空间存储额度不足，请清理后重试。',
  FILE_SIZE: '文件超过单次上传大小限制。',
  FILE_PATH: '文件路径无效，请检查命名规则。',
  FILE_DIRECTORY_NOT_EMPTY: '文件夹内仍有子文件夹，请先删除子文件夹。',
  THIRD_PARTY_SERVICE_UNAVAILABLE: '三方服务暂时不可用，请稍后重试。',
  INSTANCE_DISABLED: '实例已停用，请先启用后再操作。',
};

function containsInternalJargon(text) {
  return /\b(ClientCLI|MGR|OSS|tiana-http|product_state|submission_id|endpoint_id|config_revision)\b/i.test(text);
}

function httpErrorCode(status) {
  if (status === 401) return 'AUTH_REQUIRED';
  if (status === 403) return 'FORBIDDEN';
  if (status === 404) return 'NOT_FOUND';
  if (status === 409) return 'CONFLICT';
  if (status === 429) return 'RATE_LIMITED';
  if (status === 504) return 'RESULT_UNKNOWN';
  if (status >= 500) return 'SERVICE_UNAVAILABLE';
  return 'REQUEST_FAILED';
}

function defaultErrorMessage(status, fallback) {
  if (status === 401) return '登录已过期，请重新登录。';
  if (status === 403) return '当前账号无权执行此操作。';
  if (status === 404) return '请求的资源不存在或已被删除。';
  if (status === 409) return '内容已被修改或状态冲突，请刷新后核对。';
  if (status === 503) return '服务暂时不可用，请稍后重试。';
  if (status === 504) return '请求超时且结果未确认，请刷新核实后再操作。';
  return fallback;
}

/**
 * Send one authenticated (or public) request to the Tiana API origin.
 * Safe reads (GET/HEAD) automatically refresh once via CLI on expiry or 401.
 * Mutations never auto-replay.
 */
export async function mgrRequest(method, path, options = {}) {
  const {
    body,
    headers = {},
    signal,
    publicAccess = false,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    responseType = 'json',
    fetchImpl = globalThis.fetch,
    refreshImpl = refreshCliSession,
  } = options;

  const upperMethod = String(method || 'GET').toUpperCase();
  const isSafeRead = upperMethod === 'GET' || upperMethod === 'HEAD';
  const origin = resolveApiOrigin();
  const url = `${origin}${path.startsWith('/') ? path : `/${path}`}`;

  let credential = null;
  if (!publicAccess) {
    credential = await readCliAccessToken();
    if (credential === null) {
      await refreshImpl({ signal });
      credential = await readCliAccessToken({ allowExpiring: true });
    }
    if (credential === null) {
      return {
        ok: false,
        status: 401,
        data: null,
        headers: new Headers(),
        error: normalizeApiError(401, null),
      };
    }
  }

  const execute = async (token) => {
    const reqHeaders = new Headers(headers);
    if (!reqHeaders.has('accept')) {
      reqHeaders.set('accept', responseType === 'text' ? 'text/plain, */*' : 'application/json');
    }
    if (token) {
      reqHeaders.set('authorization', `Bearer ${token}`);
    }
    let payloadBody;
    if (body !== undefined && body !== null && upperMethod !== 'GET' && upperMethod !== 'HEAD') {
      if (typeof body === 'string' || body instanceof Uint8Array || body instanceof FormData) {
        payloadBody = body;
      } else {
        if (!reqHeaders.has('content-type')) reqHeaders.set('content-type', 'application/json');
        payloadBody = JSON.stringify(body);
      }
    }
    const timeout = AbortSignal.timeout(timeoutMs);
    const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;
    return fetchImpl(url, {
      method: upperMethod,
      headers: reqHeaders,
      body: payloadBody,
      signal: combined,
      redirect: 'manual',
    });
  };

  let response;
  try {
    response = await execute(credential?.accessToken ?? null);
    if (response.status === 401 && !publicAccess && isSafeRead) {
      const refreshed = await refreshImpl({ signal });
      if (refreshed) {
        const nextCred = await readCliAccessToken({ allowExpiring: true });
        if (nextCred !== null) {
          response = await execute(nextCred.accessToken);
        }
      }
    }
  } catch (error) {
    if (signal?.aborted) throw error;
    const isTimeout = error?.name === 'TimeoutError' || error?.code === 'ETIMEDOUT';
    const status = isTimeout ? 504 : 503;
    return {
      ok: false,
      status,
      data: null,
      headers: new Headers(),
      error: normalizeApiError(status, null, isTimeout ? '请求超时，请刷新核实后再试。' : '无法连接到云端服务，请检查网络后重试。'),
    };
  }

  if (responseType === 'raw') {
    if (!response.ok) {
      let errPayload = null;
      try { errPayload = await response.json(); } catch { /* ignore */ }
      return { ok: false, status: response.status, data: null, response, headers: response.headers, error: normalizeApiError(response.status, errPayload) };
    }
    return { ok: true, status: response.status, data: response, response, headers: response.headers, error: null };
  }

  if (response.status === 204) {
    return { ok: true, status: 204, data: null, headers: response.headers, error: null };
  }

  const rawText = await readBoundedText(response, MAX_RESPONSE_BYTES);
  if (!response.ok) {
    let errPayload = null;
    try { errPayload = rawText ? JSON.parse(rawText) : null; } catch { /* ignore */ }
    return { ok: false, status: response.status, data: null, headers: response.headers, error: normalizeApiError(response.status, errPayload) };
  }

  if (responseType === 'text') {
    return { ok: true, status: response.status, data: rawText, headers: response.headers, error: null };
  }

  if (!rawText) {
    return { ok: true, status: response.status, data: null, headers: response.headers, error: null };
  }
  try {
    return { ok: true, status: response.status, data: JSON.parse(rawText), headers: response.headers, error: null };
  } catch {
    return {
      ok: false,
      status: 502,
      data: null,
      headers: response.headers,
      error: normalizeApiError(502, null, '服务返回了无法解析的数据，请稍后重试。'),
    };
  }
}

async function readBoundedText(response, maxBytes) {
  if (!response.body) return response.text();
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new Error('Response exceeded maximum supported size.');
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks.map((c) => Buffer.from(c))).toString('utf8');
}

export function jsonResponse(status, body, extraHeaders = {}) {
  const headers = {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    ...extraHeaders,
  };
  return new Response(JSON.stringify(body), { status, headers });
}

export async function readJsonBody(request, maxBytes = 2 * 1024 * 1024) {
  const raw = await request.text();
  if (raw.length > maxBytes) {
    throw Object.assign(new Error('请求体过大。'), { code: 'PAYLOAD_TOO_LARGE', status: 413 });
  }
  if (!raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('JSON object required');
    }
    return parsed;
  } catch {
    throw Object.assign(new Error('请求参数格式无效。'), { code: 'INVALID_JSON', status: 400 });
  }
}

export function isValidSafePath(path) {
  if (typeof path !== 'string') return false;
  if (path.includes('\0') || path.includes('\\')) return false;
  const parts = path.split('/');
  for (const part of parts) {
    if (part === '..' || part === '.') return false;
  }
  return path.length <= 1024;
}

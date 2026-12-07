import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { mgrRequest, normalizeApiError, isValidSafePath } from '../host/mgr-client.js';
import {
  clearDataPlaneTokenCache,
  getDataPlaneCacheSize,
  getScopedEndpointToken,
  getSpaceGeneration,
} from '../host/data-plane.js';
import { registerConsoleRoutes } from '../host/routes-console.js';

async function withTempCreds(t, origin, entry) {
  const root = await mkdtemp(join(tmpdir(), 'tiana-console-creds-'));
  const prevXdg = process.env.XDG_CONFIG_HOME;
  const prevOrigin = process.env.TIANA_API_ORIGIN;
  process.env.XDG_CONFIG_HOME = root;
  process.env.TIANA_API_ORIGIN = origin;
  await mkdir(join(root, 'tiana'), { recursive: true });
  await writeFile(
    join(root, 'tiana', 'credentials.json'),
    JSON.stringify({ credentials: { [origin]: entry } }),
    { mode: 0o600 },
  );
  t.after(async () => {
    if (prevXdg === undefined) delete process.env.XDG_CONFIG_HOME;
    else process.env.XDG_CONFIG_HOME = prevXdg;
    if (prevOrigin === undefined) delete process.env.TIANA_API_ORIGIN;
    else process.env.TIANA_API_ORIGIN = prevOrigin;
    await rm(root, { recursive: true, force: true });
  });
  return join(root, 'tiana', 'credentials.json');
}

function captureRoutes(options = {}) {
  const routes = new Map();
  const connection = {
    fetch: {
      register(route) {
        routes.set(route.path, route);
        return () => routes.delete(route.path);
      },
    },
  };
  const disposers = registerConsoleRoutes(connection, options);
  const call = (path, init = {}) => {
    const url = new URL(path, 'http://dsh.internal');
    const route = routes.get(url.pathname);
    assert.ok(route, `route missing: ${url.pathname}`);
    return route.fetch(new Request(url, init));
  };
  return { routes, call, dispose: () => disposers.forEach((d) => d()) };
}

test('mgrRequest injects Bearer token, refreshes once on 401 for GET, and never replays POST mutations', async (t) => {
  const origin = 'https://console.example.test';
  const credFile = await withTempCreds(t, origin, {
    access_token: 'old-token',
    expires_at: '2099-01-01T00:00:00Z',
    user_id: 'u1',
    tenant_id: 'ten-1',
  });

  let getCalls = 0;
  let refreshCalls = 0;
  const refreshImpl = async () => {
    refreshCalls += 1;
    await writeFile(
      credFile,
      JSON.stringify({
        credentials: {
          [origin]: { access_token: 'new-token', expires_at: '2099-01-01T00:00:00Z', user_id: 'u1', tenant_id: 'ten-1' },
        },
      }),
      { mode: 0o600 },
    );
    return true;
  };

  const getRes = await mgrRequest('GET', '/api/v1/instances', {
    refreshImpl,
    fetchImpl: async (_url, init) => {
      getCalls += 1;
      const auth = new Headers(init.headers).get('authorization');
      if (auth === 'Bearer old-token') return new Response(JSON.stringify({ error: { code: 'AUTH_REQUIRED' } }), { status: 401 });
      return new Response(JSON.stringify({ items: [{ id: 'ins-1' }] }), { status: 200 });
    },
  });
  assert.equal(getRes.ok, true);
  assert.equal(getCalls, 2);
  assert.equal(refreshCalls, 1);

  let postCalls = 0;
  const postRes = await mgrRequest('POST', '/api/v1/instances', {
    body: { display_name: 'demo' },
    refreshImpl,
    fetchImpl: async () => {
      postCalls += 1;
      return new Response(JSON.stringify({ error: { code: 'AUTH_REQUIRED' } }), { status: 401 });
    },
  });
  assert.equal(postRes.ok, false);
  assert.equal(postRes.status, 401);
  assert.equal(postCalls, 1, 'mutations must never auto-replay');
});

test('normalizeApiError maps status codes and strips internal architecture jargon', () => {
  for (const status of [401, 403, 404, 409, 503, 504]) {
    const err = normalizeApiError(status, { error: { message: 'MGR ClientCLI tiana-http failure' } });
    assert.equal(err.status, status);
    assert.doesNotMatch(err.message, /\b(ClientCLI|MGR|OSS|tiana-http|product_state|submission_id)\b/i);
  }
});

test('data-plane endpoint token cache isolates by spaceGeneration and clears on switch/logout', async () => {
  clearDataPlaneTokenCache();
  let issued = 0;
  const mgr = async () => {
    issued += 1;
    return { ok: true, status: 200, data: { token: `tok-${issued}`, expires_at: Math.floor(Date.now() / 1000) + 900 } };
  };
  const readToken = async () => ({ accessToken: 'cli-a', expiresAt: Date.now() + 999999, accountKey: 'u1:ten-1' });

  const first = await getScopedEndpointToken({ instanceId: 'ins-1', endpointId: 'ep-1', mgr, readToken });
  const second = await getScopedEndpointToken({ instanceId: 'ins-1', endpointId: 'ep-1', mgr, readToken });
  assert.equal(first.token, second.token);
  assert.equal(issued, 1);
  assert.equal(getDataPlaneCacheSize(), 1);

  const prevGen = getSpaceGeneration();
  clearDataPlaneTokenCache();
  assert.equal(getDataPlaneCacheSize(), 0);
  assert.ok(getSpaceGeneration() > prevGen);

  const third = await getScopedEndpointToken({ instanceId: 'ins-1', endpointId: 'ep-1', mgr, readToken });
  assert.equal(third.token, 'tok-2');
  assert.equal(issued, 2);
});

test('console routes never expose secrets/init, secrets/connection, or secrets/recover', () => {
  const { routes, dispose } = captureRoutes();
  assert.equal(routes.has('/api/tiana/secrets/init'), false);
  assert.equal(routes.has('/api/tiana/secrets/connection'), false);
  assert.equal(routes.has('/api/tiana/secrets/recover'), false);
  assert.equal(routes.has('/api/tiana/secrets/details'), true);
  assert.equal(routes.has('/api/tiana/secrets/list'), true);
  assert.equal(routes.has('/api/tiana/secrets/set'), true);
  assert.equal(routes.has('/api/tiana/secrets/remove'), true);
  dispose();
});

test('path traversal, invalid IDs, and provider-icon allowlist & security headers are enforced', async () => {
  assert.equal(isValidSafePath('docs/readme.md'), true);
  assert.equal(isValidSafePath('../etc/passwd'), false);
  assert.equal(isValidSafePath('a\\b'), false);
  assert.equal(isValidSafePath('a\0b'), false);

  const svgBytes = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"></svg>');
  const { call, dispose } = captureRoutes({
    mgr: async () => ({ ok: true, status: 200, data: { items: [] } }),
    fetchImpl: async (url) => {
      if (String(url).includes('ok-icon.svg')) {
        return new Response(svgBytes, { status: 200, headers: { 'content-type': 'image/svg+xml' } });
      }
      return new Response('not an image', { status: 200, headers: { 'content-type': 'text/html' } });
    },
  });

  // Invalid path traversal on files/list
  const badPath = await (await call('/api/tiana/files/list?path=../secret')).json();
  assert.equal(badPath.ok, false);
  assert.equal(badPath.error.code, 'FILE_PATH');

  // Invalid secret key
  const badKey = await (await call('/api/tiana/secrets/set', { method: 'POST', body: JSON.stringify({ key: 'INVALID..KEY', value: 'x' }) })).json();
  assert.equal(badKey.ok, false);
  assert.equal(badKey.error.code, 'INVALID_SECRET_KEY');

  // Disallowed external host for provider-icon
  const badIconHost = await call('/api/tiana/third-party/provider-icon?url=https://evil.example.com/a.png');
  assert.equal(badIconHost.status, 400);

  // Non-image content-type rejected
  const badIconType = await call('/api/tiana/third-party/provider-icon?url=https://console.tianacloud.com/not-image.html');
  assert.equal(badIconType.status, 415);

  // Valid SVG icon served with strict sandbox CSP + nosniff + CORP
  const okIcon = await call('/api/tiana/third-party/provider-icon?url=https://console.tianacloud.com/icons/ok-icon.svg');
  assert.equal(okIcon.status, 200);
  assert.equal(okIcon.headers.get('content-security-policy'), "default-src 'none'; sandbox");
  assert.equal(okIcon.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(okIcon.headers.get('cross-origin-resource-policy'), 'same-origin');

  dispose();
});

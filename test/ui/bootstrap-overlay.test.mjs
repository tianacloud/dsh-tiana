import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { build } from 'esbuild';
import { chromium } from 'playwright';

let browser, server, origin;

before(async () => {
  const bundle = await build({
    bundle: true,
    write: false,
    format: 'iife',
    stdin: {
      resolveDir: resolve('.'),
      contents: `import React from 'react'; import {createRoot} from 'react-dom/client';
        window.__ModuleLoader__ = {load({factory}) {
          let main, dictionary;
          const t = key => dictionary.zh[key] ?? key;
          const ctx = {effect: fn => fn(), get: () => undefined,
            locale: {register: (ns,value) => {dictionary=value}, bind: () => t, getLocale: () => ({active:'zh'})},
            slots: {inject: (name,fn) => fn(), register: (spec, component) => {if(spec.name==='main') main=component;}}};
          factory(name => {if(name==='react') return React; throw new Error(name)}).apply(ctx);
          createRoot(document.getElementById('root')).render(React.createElement(main,{t,initialSection:new URL(location.href).searchParams.get('section') ?? 'templates'}));
        }};`,
    },
  });
  const client = await readFile(new URL('../../client.js', import.meta.url));
  server = createServer((req, res) => {
    if (req.url === '/bundle.js') {
      res.setHeader('content-type', 'text/javascript; charset=utf-8');
      res.end(bundle.outputFiles[0].contents);
    } else if (req.url === '/client.js') {
      res.setHeader('content-type', 'text/javascript; charset=utf-8');
      res.end(client);
    } else {
      res.setHeader('content-type', 'text/html; charset=utf-8');
      res.end(`<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>DSH bootstrap overlay</title><style>
        :root{--dsw-alias-bg-base:#fff;--dsw-alias-bg-layer-1:#fff;--dsw-alias-bg-layer-2:#f5f6f7;--dsw-alias-border-l1:#e2e4e8;--dsw-alias-label-primary:#17202b;--dsw-alias-label-secondary:#596575;--dsw-alias-label-tertiary:#747e8c;--dsw-alias-brand-primary:#16775f;--dsw-alias-state-error-primary:#d05b5b}
        body{margin:0;font-family:Arial,sans-serif}#root{height:100vh}
      </style><script>
        window.__authPopups = [];
        window.open = (url, target, features) => {
          const record = { initialUrl: url, target, features, closed: false, location: { href: url }, close() { this.closed = true; } };
          window.__authPopups.push(record);
          return record;
        };
      </script></head><body><div id="root"></div><script src="/bundle.js"></script><script src="/client.js"></script></body></html>`);
    }
  }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ headless: true, executablePath: process.env.TIANA_TEST_CHROME });
});

after(async () => {
  await browser?.close();
  if (server) await new Promise((r) => server.close(r));
});

async function setup(t, handler) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
  page.setDefaultTimeout(8000);
  t.after(() => page.close());
  const calls = [];
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  t.after(() => assert.deepEqual(errors, []));
  await page.route('**/api/tiana/**', async (route) => {
    const url = new URL(route.request().url());
    calls.push(`${route.request().method()} ${url.pathname}`);
    let value = await handler(url, route);
    if (value === false) return;
    if (value === undefined) {
      if (url.pathname.endsWith('/status')) value = { ok: true, loggedIn: false, error: null };
      else if (url.pathname.endsWith('/spaces')) value = { ok: true, items: [], currentTenantId: null };
      else if (url.pathname.endsWith('/workspaces')) value = { ok: true, items: [] };
      else value = { ok: true, items: [], categories: [], nextCursor: null };
    }
    await route.fulfill({ json: value });
  });
  return { page, calls };
}

test('blocking bootstrap overlay shows live steps, mirror fallback, and triggers status once ready', async (t) => {
  const sequence = [
    {
      ok: true,
      phase: 'running',
      blocking: true,
      ready: false,
      registry: 'china-mirror',
      error: null,
      steps: [
        { id: 'check_cli', status: 'done', detail: 'missing' },
        { id: 'install_cli', status: 'running', detail: 'china-mirror' },
        { id: 'install_skills', status: 'pending', detail: null },
      ],
    },
    {
      ok: true,
      phase: 'running',
      blocking: true,
      ready: false,
      cliVersion: '1.0.35',
      registry: 'china-mirror',
      error: null,
      steps: [
        { id: 'check_cli', status: 'done', detail: 'missing' },
        { id: 'install_cli', status: 'done', detail: '1.0.35' },
        { id: 'install_skills', status: 'running', detail: null },
      ],
    },
    {
      ok: true,
      phase: 'ready',
      blocking: false,
      ready: true,
      cliVersion: '1.0.35',
      registry: 'china-mirror',
      error: null,
      steps: [
        { id: 'check_cli', status: 'done', detail: 'missing' },
        { id: 'install_cli', status: 'done', detail: '1.0.35' },
        { id: 'install_skills', status: 'done', detail: null },
      ],
    },
  ];
  let index = 0;
  let releaseSecondPoll = null;
  const secondPollGate = new Promise((r) => { releaseSecondPoll = r; });

  const { page, calls } = await setup(t, async (url) => {
    if (url.pathname === '/api/tiana/bootstrap') {
      if (index === 1) await secondPollGate;
      const item = sequence[Math.min(index, sequence.length - 1)];
      index += 1;
      return item;
    }
    if (url.pathname === '/api/tiana/status') {
      return { ok: true, loggedIn: true, error: null };
    }
  });

  await page.goto(origin);
  const dialog = page.locator('.tiana-bootstrap-mask');
  await dialog.waitFor({ state: 'visible' });

  await page.getByText('正在初始化 Tiana').waitFor();
  await page.getByText('检查本地环境与 Tiana CLI').waitFor();
  await page.getByText('安装 / 更新 Tiana CLI').waitFor();
  await page.getByText('安装官方 Tiana 技能').waitFor();
  await page.getByText('未检测到 CLI，准备安装').waitFor();
  await page.getByText('已回退至中国镜像源加速下载').waitFor();
  assert.equal(calls.filter((c) => c.endsWith('/api/tiana/status')).length, 0, 'status must wait until bootstrap is non-blocking');

  releaseSecondPoll();
  await page.getByText('版本 1.0.35').waitFor();
  await dialog.waitFor({ state: 'hidden' });
  await page.getByText('已连接 Tiana', { exact: true }).waitFor();
  assert.ok(calls.some((c) => c.endsWith('/api/tiana/status')));
});

test('bootstrap error overlay shows error details and retries via POST /api/tiana/bootstrap/retry', async (t) => {
  let state = {
    ok: true,
    phase: 'error',
    blocking: true,
    ready: false,
    error: 'npm exited with 1: ETIMEDOUT',
    steps: [
      { id: 'check_cli', status: 'done', detail: 'missing' },
      { id: 'install_cli', status: 'error', detail: 'npm exited with 1: ETIMEDOUT' },
      { id: 'install_skills', status: 'pending', detail: null },
    ],
  };

  const { page, calls } = await setup(t, async (url, route) => {
    if (url.pathname === '/api/tiana/bootstrap') return state;
    if (url.pathname === '/api/tiana/bootstrap/retry' && route.request().method() === 'POST') {
      state = {
        ok: true,
        phase: 'running',
        blocking: true,
        ready: false,
        error: null,
        steps: [
          { id: 'check_cli', status: 'done', detail: 'missing' },
          { id: 'install_cli', status: 'running', detail: null },
          { id: 'install_skills', status: 'pending', detail: null },
        ],
      };
      setTimeout(() => {
        state = {
          ok: true,
          phase: 'ready',
          blocking: false,
          ready: true,
          cliVersion: '1.0.35',
          error: null,
          steps: [
            { id: 'check_cli', status: 'done', detail: 'missing' },
            { id: 'install_cli', status: 'done', detail: '1.0.35' },
            { id: 'install_skills', status: 'done', detail: null },
          ],
        };
      }, 200);
      return state;
    }
    if (url.pathname === '/api/tiana/status') {
      return { ok: true, loggedIn: false, error: null };
    }
  });

  await page.goto(origin);
  await page.getByText('初始化失败').waitFor();
  await page.getByText('npm exited with 1: ETIMEDOUT').waitFor();
  await page.getByRole('button', { name: '重试初始化' }).click();

  await page.locator('.tiana-bootstrap-mask').waitFor({ state: 'hidden' });
  await page.getByRole('button', { name: '登录 Tiana' }).waitFor();
  assert.ok(calls.includes('POST /api/tiana/bootstrap/retry'));
  assert.ok(calls.includes('GET /api/tiana/status'));
});

test('bootstrap error overlay validates custom registry client-side and retries with forced registry override', async (t) => {
  const forcedRegistry = 'https://mirrors.cloud.tencent.com/npm';
  const longError = Array.from({ length: 12 }, (_, idx) => `npm error line ${idx + 1}: ETIMEDOUT connecting to registry`).join('\n');
  let state = {
    ok: true,
    phase: 'error',
    blocking: true,
    ready: false,
    customRegistry: null,
    error: longError,
    steps: [
      { id: 'check_cli', status: 'done', detail: 'missing' },
      { id: 'install_cli', status: 'error', detail: longError },
      { id: 'install_skills', status: 'pending', detail: null },
    ],
  };

  let retryPayloads = [];
  let releaseReady = null;
  const readyGate = new Promise((r) => { releaseReady = r; });

  const { page, calls } = await setup(t, async (url, route) => {
    if (url.pathname === '/api/tiana/bootstrap') return state;
    if (url.pathname === '/api/tiana/bootstrap/retry' && route.request().method() === 'POST') {
      const body = route.request().postDataJSON();
      retryPayloads.push(body);
      state = {
        ok: true,
        phase: 'running',
        blocking: true,
        ready: false,
        registry: 'custom',
        customRegistry: body.registry,
        error: null,
        steps: [
          { id: 'check_cli', status: 'done', detail: 'missing' },
          { id: 'install_cli', status: 'running', detail: `custom:${body.registry}` },
          { id: 'install_skills', status: 'pending', detail: null },
        ],
      };
      void readyGate.then(() => {
        state = {
          ok: true,
          phase: 'ready',
          blocking: false,
          ready: true,
          cliVersion: '1.0.35',
          registry: 'custom',
          customRegistry: body.registry,
          error: null,
          steps: [
            { id: 'check_cli', status: 'done', detail: 'missing' },
            { id: 'install_cli', status: 'done', detail: '1.0.35' },
            { id: 'install_skills', status: 'done', detail: null },
          ],
        };
      });
      return state;
    }
    if (url.pathname === '/api/tiana/status') {
      return { ok: true, loggedIn: true, error: null };
    }
  });

  await page.goto(origin);
  await page.getByText('初始化失败').waitFor();

  const errorMetrics = await page.locator('.tiana-bootstrap-error-text').evaluate((el) => ({
    clientHeight: el.clientHeight,
    scrollHeight: el.scrollHeight,
    overflowY: getComputedStyle(el).overflowY,
  }));
  assert.equal(errorMetrics.overflowY, 'auto');
  assert.ok(errorMetrics.clientHeight <= 96, `expected fixed error height <= 96, got ${errorMetrics.clientHeight}`);
  assert.ok(errorMetrics.scrollHeight > errorMetrics.clientHeight, 'expected long error text to scroll');

  const registryInput = page.locator('#tiana-bootstrap-registry');
  await registryInput.waitFor({ state: 'visible' });
  const retryButton = page.getByRole('button', { name: '重试初始化' });

  // Client-side validation rejects invalid URL without calling retry endpoint
  await registryInput.fill('ftp://invalid.example.com?foo=bar');
  await retryButton.click();
  await page.getByText('请输入有效的 http:// 或 https:// 镜像源地址（不能包含空格或查询参数）。').waitFor();
  assert.equal(calls.filter((c) => c === 'POST /api/tiana/bootstrap/retry').length, 0);

  // Valid custom registry (with trailing slash) is normalized and sent in POST body
  await registryInput.fill(`${forcedRegistry}/`);
  await retryButton.click();

  await page.getByText(`已使用自定义镜像源 ${forcedRegistry}`).waitFor();
  assert.deepEqual(retryPayloads, [{ registry: forcedRegistry }]);

  releaseReady();
  await page.locator('.tiana-bootstrap-mask').waitFor({ state: 'hidden' });
  await page.getByText('已连接 Tiana', { exact: true }).waitFor();
});

test('AccountBadge shows starting state and inline error when login/start fails on templates tab', async (t) => {
  let releaseLogin = null;
  const loginGate = new Promise((r) => { releaseLogin = r; });

  const { page } = await setup(t, async (url) => {
    if (url.pathname === '/api/tiana/bootstrap') {
      return { ok: true, phase: 'ready', blocking: false, ready: true, steps: [] };
    }
    if (url.pathname === '/api/tiana/status') {
      return { ok: true, loggedIn: false, error: null };
    }
    if (url.pathname === '/api/tiana/login/start') {
      await loginGate;
      return {
        ok: true,
        status: 'failed',
        pending: false,
        loggedIn: false,
        verificationUri: null,
        error: { code: 'CLI_MISSING', message: 'Tiana CLI is not installed or not on PATH.' },
      };
    }
  });

  await page.goto(origin);
  const loginButton = page.locator('.tiana-account-login');
  await page.getByRole('button', { name: '登录 Tiana' }).waitFor();
  assert.equal(await loginButton.innerText(), '登录 Tiana');

  await loginButton.click();
  await page.getByRole('button', { name: '正在启动登录…' }).waitFor();
  assert.equal(await loginButton.isDisabled(), true);

  releaseLogin();
  const inlineError = page.locator('.tiana-account-error');
  await inlineError.waitFor({ state: 'visible' });
  assert.match(await inlineError.innerText(), /Tiana CLI 不可用/);
  assert.equal(await loginButton.innerText(), '登录 Tiana');
  assert.equal(await loginButton.isDisabled(), false);
});

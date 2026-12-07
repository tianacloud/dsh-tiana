import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { build } from 'esbuild';
import { chromium } from 'playwright';

let browser;
let server;
let origin;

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
      res.end(`<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>DSH Console Pages</title><style>
        :root{--dsw-alias-bg-base:#fff;--dsw-alias-bg-layer-1:#fff;--dsw-alias-bg-layer-2:#f5f6f7;--dsw-alias-border-l1:#e2e4e8;--dsw-alias-border-l2:#c8ccd4;--dsw-alias-label-primary:#17202b;--dsw-alias-label-secondary:#596575;--dsw-alias-label-tertiary:#747e8c;--dsw-alias-brand-primary:#16775f;--dsw-alias-state-success-primary:#16a34a;--dsw-alias-state-warn-primary:#d97706;--dsw-alias-state-error-primary:#dc2626}
        body{margin:0;font-family:Arial,sans-serif}#root{height:100vh}
      </style></head><body><div id="root"></div><script src="/bundle.js"></script><script src="/client.js"></script></body></html>`);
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

const defaultSpaces = [
  { tenantId: 'ten-a', displayName: '个人空间', isDefault: true },
  { tenantId: 'ten-b', displayName: '协作空间' },
];

async function setup(t, handler, viewport = { width: 1280, height: 800 }) {
  const page = await browser.newPage({ viewport });
  page.setDefaultTimeout(8000);
  t.after(() => page.close());
  const errors = [];
  const calls = [];
  page.on('pageerror', (err) => errors.push(err.message));
  t.after(() => assert.deepEqual(errors, []));

  await page.route('**/api/tiana/**', async (route) => {
    const url = new URL(route.request().url());
    calls.push(`${route.request().method()} ${url.pathname}${url.search}`);
    const custom = await handler?.(url, route);
    if (custom === false) return;
    if (custom !== undefined) {
      await route.fulfill({ json: custom });
      return;
    }
    if (url.pathname.endsWith('/status')) return route.fulfill({ json: { loggedIn: true, error: null } });
    if (url.pathname.endsWith('/spaces')) return route.fulfill({ json: { ok: true, items: defaultSpaces, currentTenantId: 'ten-a' } });
    if (url.pathname.endsWith('/capabilities')) {
      return route.fulfill({ json: { ok: true, data: { function_enabled: true, vault_enabled: true, third_party_service_menu_enabled: true } } });
    }
    if (url.pathname.endsWith('/groups')) return route.fulfill({ json: { ok: true, data: { items: [] } } });
    if (url.pathname.endsWith('/usage')) return route.fulfill({ json: { ok: true, data: { instances: [] } } });
    if (url.pathname.endsWith('/workspaces')) return route.fulfill({ json: { ok: true, items: [] } });
    return route.fulfill({ json: { ok: true, data: { items: [], total_pages: 1 }, items: [], categories: [], nextCursor: null } });
  });

  return { page, calls };
}

test('capabilities strict === true hides disabled modules and shows non-blocking retry on failure', async (t) => {
  let failCap = true;
  const { page } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/capabilities')) {
      if (failCap) return { ok: false, status: 503, error: { code: 'UNAVAILABLE', message: 'fail' } };
      return { ok: true, data: { function_enabled: true, vault_enabled: false, third_party_service_menu_enabled: true } };
    }
  });
  await page.goto(origin);
  await page.getByText('部分云端模块状态读取失败').waitFor();
  assert.equal(await page.getByRole('button', { name: '后端服务', exact: true }).count(), 0);
  assert.equal(await page.getByRole('button', { name: '密钥库', exact: true }).count(), 0);
  failCap = false;
  await page.getByRole('button', { name: '重新检测', exact: true }).click();
  await page.getByRole('button', { name: '后端服务', exact: true }).waitFor();
  await page.getByRole('button', { name: '三方服务', exact: true }).waitFor();
  assert.equal(await page.getByRole('button', { name: '密钥库', exact: true }).count(), 0);
});

test('secrets uninitialized state omits init button and enabled secrets tab wakes on demand', async (t) => {
  let initialized = false;
  const { page, calls } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/secrets/details')) {
      if (!initialized) return { ok: false, status: 404, error: { code: 'SECRETS_NOT_INITIALIZED', message: 'not init' } };
      return { ok: true, data: { instance: { id: 'ins-sec-1', product_state: 'ACTIVE', enabled: true, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }, secret_count: '1' } };
    }
    if (url.pathname.endsWith('/secrets/list')) {
      return { ok: true, data: { items: [{ key: 'prod/db/pass', version: '2' }], next_cursor: '' } };
    }
  });
  await page.goto(`${origin}/?section=secrets`);
  await page.getByRole('link', { name: '前往 Console 启用并保存安全口令' }).waitFor();
  assert.equal(await page.getByRole('button', { name: /直接启用/ }).count(), 0);

  initialized = true;
  await page.getByRole('button', { name: '已启用，刷新状态' }).click();
  await page.getByRole('tab', { name: '密钥管理' }).click();
  // On-demand wake: /secrets/list MUST NOT be called yet!
  assert.equal(calls.filter((c) => c.includes('/secrets/list')).length, 0);
  await page.getByRole('button', { name: '加载密钥列表' }).click();
  await page.getByText('prod/db/pass', { exact: true }).waitFor();
  assert.equal(calls.filter((c) => c.includes('/secrets/list')).length, 1);
});

test('databases SQL workbench confirms write SQL, enters unknown state on write timeout, and adapts to narrow width', async (t) => {
  let sqlCalls = 0;
  const { page } = await setup(t, async (url, route) => {
    if (url.pathname.endsWith('/instances') && url.searchParams.get('product_family') === 'classic') {
      return { ok: true, data: { items: [{ id: 'db-1', display_name: '主库', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-db-1', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }], total_pages: 1 } };
    }
    if (url.pathname.endsWith('/instances/detail')) {
      return { ok: true, data: { instance: { id: 'db-1', display_name: '主库', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-db-1', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }, revision: '1' } };
    }
    if (url.pathname.endsWith('/branches')) {
      return { ok: true, data: { items: [{ branch_id: 'br-1', name: 'main', root: true, endpoint_id: 'ep-db-1' }] } };
    }
    if (url.pathname.endsWith('/databases/query')) {
      const body = route.request().postDataJSON();
      if (body.sql.includes('sqlite_master')) return { ok: true, data: { columns: ['name'], rows: [['users']], rowsAffected: 0, durationMs: 5 } };
      sqlCalls += 1;
      return { ok: false, status: 504, error: { code: 'RESULT_UNKNOWN', message: 'timeout' } };
    }
  });
  await page.goto(`${origin}/?section=databases`);
  await page.getByRole('button', { name: '主库', exact: true }).click();
  await page.getByRole('tab', { name: '数据查询' }).click();
  await page.getByLabel('SQL 编辑器').fill('DELETE FROM users WHERE id = 1;');
  await page.getByRole('button', { name: '执行 SQL' }).click();
  // Confirm dialog must appear before write SQL runs
  assert.equal(sqlCalls, 0);
  await page.getByText('确认执行写入 SQL？').waitFor();
  await page.getByRole('dialog').getByRole('button', { name: '执行 SQL' }).click();
  await page.getByText('执行结果未确认，请先查询核实数据状态，切勿直接重试。').waitFor();
  assert.equal(sqlCalls, 1);
});

test('functions 7 tabs, dirty guard across leave paths, and invoke custom token cleared on tab switch', async (t) => {
  const { page } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/instances') && url.searchParams.get('engine') === 'function') {
      return { ok: true, data: { items: [{ id: 'fn-1', display_name: '订单服务', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-fn-1', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }], total_pages: 1 } };
    }
    if (url.pathname.endsWith('/instances/detail')) {
      return { ok: true, data: { instance: { id: 'fn-1', display_name: '订单服务', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-fn-1', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }, revision: '1' } };
    }
    if (url.pathname.endsWith('/functions/parameters')) {
      return { ok: true, data: { parameters: { PORT: { kind: 'plain', value: '8080' } } } };
    }
  });
  await page.goto(`${origin}/?section=functions`);
  await page.getByRole('button', { name: '订单服务', exact: true }).click();
  // Verify 7 tabs
  assert.equal(await page.getByRole('tab').count(), 7);

  // Dirty guard on Config -> switching tab must prompt confirm dialog
  await page.getByRole('tab', { name: '配置' }).click();
  await page.getByRole('button', { name: '添加参数' }).click();
  await page.getByRole('tab', { name: '调用测试' }).click();
  await page.getByText('放弃未保存的更改？').waitFor();
  await page.getByRole('button', { name: '放弃更改并继续' }).click();

  // Invoke tab: custom token masked and cleared on tab switch
  await page.getByLabel('自定义凭据').check();
  const tokenInput = page.getByLabel('访问凭据');
  assert.equal(await tokenInput.getAttribute('type'), 'password');
  await tokenInput.fill('secret-custom-token');
  await page.getByRole('tab', { name: '概览' }).click();
  await page.getByRole('tab', { name: '调用测试' }).click();
  await page.getByLabel('自定义凭据').check();
  assert.equal(await page.getByLabel('访问凭据').inputValue(), '');
});

test('files upload pre-checks max_upload_bytes and shows inline conflict without nested modal', async (t) => {
  const { page } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/files/capabilities')) {
      return { ok: true, data: { file_bytes: '100', storage_bytes: '100', storage_limit: '10000', reserved_bytes: '0', max_upload_bytes: 10 } };
    }
    if (url.pathname.endsWith('/files/list')) {
      return { ok: true, data: { items: [], cursor: '' } };
    }
    if (url.pathname.endsWith('/files/upload')) {
      return { ok: false, status: 409, error: { code: 'FILE_EXISTS', message: 'exists' } };
    }
  });
  await page.goto(`${origin}/?section=files`);
  await page.getByText('此文件夹为空').waitFor();
  // Upload one oversized file (>10 bytes) + one small conflicting file (<=10 bytes)
  await page.locator('input[type="file"]').setInputFiles([
    { name: 'big.txt', mimeType: 'text/plain', buffer: Buffer.from('0123456789abcdef') },
    { name: 'dup.txt', mimeType: 'text/plain', buffer: Buffer.from('hi') },
  ]);
  await page.getByText(/超过单次上传上限/).waitFor();
  await page.getByRole('button', { name: '开始上传' }).click();
  await page.getByText('该路径已存在同名文件').waitFor();
  // Strictly ONE dialog in DOM (no nested modal!)
  assert.equal(await page.getByRole('dialog').count(), 1);
});

test('third-party provider icon backing, API key reveal clears on tab switch, and repositories wake on demand', async (t) => {
  const { page, calls } = await setup(t, async (url, route) => {
    if (url.pathname.endsWith('/third-party/provider-icon')) {
      await route.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"></svg>' });
      return false;
    }
    if (url.pathname.endsWith('/third-party/catalog')) {
      return {
        ok: true,
        data: {
          categories: [{ id: 1, slug: 'speech', name: '语音服务', description: '语音识别', order: 1, eligible: true, enabled: true }],
          providers: [{ id: 1, slug: 'p1', name: '供应商A', icon: 'https://console.tianacloud.com/icon.svg' }],
          apis: [{ id: 1, slug: 'asr', name: '语音转文字', category_id: 1, provider_id: 1, rule: 'count', quota: '1000', period: 'day', price: { units: '1', compute: '1000000000' } }],
        },
      };
    }
    if (url.pathname.endsWith('/third-party/keys')) {
      return { ok: true, data: [{ id: 1, name: '主Key', key: 'api-live-secret-123', created_at: 1700000000 }] };
    }
    if (url.pathname.endsWith('/instances') && url.searchParams.get('engine') === 'git') {
      return { ok: true, data: { items: [{ id: 'git-1', display_name: '前端仓库', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-git-1', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }], total_pages: 1 } };
    }
    if (url.pathname.endsWith('/instances/detail')) {
      return { ok: true, data: { instance: { id: 'git-1', display_name: '前端仓库', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-git-1', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }, revision: '1' } };
    }
  });
  await page.goto(`${origin}/?section=third-party`);
  await page.getByRole('button', { name: /查看 API/ }).click();
  assert.equal(await page.locator('.tiana-provider-icon-wrap img').count(), 1);
  await page.getByRole('tab', { name: 'API Key' }).click();
  await page.getByRole('button', { name: '显示 主Key' }).click();
  await page.getByText('api-live-secret-123').waitFor();
  await page.getByRole('tab', { name: '服务配置' }).click();
  await page.getByRole('tab', { name: 'API Key' }).click();
  assert.equal(await page.getByText('api-live-secret-123').count(), 0);

  // Repositories on-demand wake
  await page.getByRole('button', { name: '代码仓库', exact: true }).click();
  await page.getByRole('button', { name: '前端仓库', exact: true }).click();
  await page.getByRole('tab', { name: '仓库浏览' }).click();
  assert.equal(calls.filter((c) => c.includes('/git/refs')).length, 0);
  await page.getByRole('button', { name: '加载仓库内容' }).waitFor();
});

test('multi-viewport container-query stress test: 52px rail, narrow topbar, and zero horizontal overflow', async (t) => {
  const { page } = await setup(t, async () => undefined, { width: 1280, height: 800 });
  await page.goto(`${origin}/?section=databases`);

  // Collapse wide nav to 52px rail and verify compact account/space popups fit without overflow
  await page.getByRole('button', { name: '收起导航' }).click();
  const railBox = await page.locator('.tiana-nav.is-collapsed').boundingBox();
  assert.ok(railBox && railBox.width <= 54, `collapsed rail width was ${railBox?.width}`);
  await page.getByRole('button', { name: '账号菜单' }).click();
  await page.locator('.tiana-rail-popover').waitFor();

  for (const [w, h] of [[1024, 640], [960, 600], [800, 520], [390, 844]]) {
    await page.setViewportSize({ width: w, height: h });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 1, `unexpected horizontal overflow ${overflow}px at ${w}x${h}`);
  }
  // At 390x844 narrow topbar exposes grouped module switcher & persistent account menu
  await page.getByRole('button', { name: '切换功能模块' }).click();
  await page.getByText('云端资源').waitFor();
  assert.equal(await page.getByRole('button', { name: '账号菜单' }).isVisible(), true);
});

test('responsive layout adapts to 280px host sidebar across narrow and desktop viewports', async (t) => {
  const { page } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/files/capabilities')) {
      return { ok: true, data: { file_bytes: '1024', storage_bytes: '2048', storage_limit: '10240', reserved_bytes: '0', max_upload_bytes: 100000 } };
    }
    if (url.pathname.endsWith('/files/list')) {
      return { ok: true, data: { items: [], cursor: '' } };
    }
    if (url.pathname.endsWith('/instances') && url.searchParams.get('product_family') === 'classic') {
      return { ok: true, data: { items: [{ id: 'db-layout', display_name: '布局测试库', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-layout', created_at: '2026-01-01T00:00:00Z' }], total_pages: 1 } };
    }
    if (url.pathname.endsWith('/instances/detail')) {
      return { ok: true, data: { instance: { id: 'db-layout', display_name: '布局测试库', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-layout', created_at: '2026-01-01T00:00:00Z' }, revision: '1' } };
    }
    if (url.pathname.endsWith('/branches')) {
      return { ok: true, data: { items: [{ branch_id: 'b-main', name: 'main', root: true, protected: true, endpoint_id: 'ep-layout' }] } };
    }
    if (url.pathname.endsWith('/databases/query')) {
      return { ok: true, data: { columns: ['name'], rows: [['users']], rowsAffected: 0, durationMs: 2 } };
    }
  }, { width: 1280, height: 800 });

  await page.goto(`${origin}/?section=files`);
  await page.getByText('文件存储用量').waitFor();
  // Simulate DSH 280px host sidebar by constraining #root to calc(100vw - 280px)
  await page.addStyleTag({ content: '#root { width: calc(100vw - 280px) !important; margin-left: 280px; }' });

  // At 1280x800 (net 1000px panel, ~804px content): 3-col files summary grid stays 3 columns
  const gridCols1280 = await page.locator('.tiana-c-grid-3').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  assert.equal(gridCols1280, 3, 'files 3-col grid should remain 3 columns at 1280x800 with 280px host sidebar');

  // Switch to Databases SQL query tab at 1280x800: SQL workbench stays 2 columns
  await page.getByRole('button', { name: '数据存储', exact: true }).click();
  await page.getByRole('button', { name: '布局测试库', exact: true }).click();
  await page.getByRole('tab', { name: '数据查询' }).click();
  await page.locator('.tiana-sql-layout').waitFor();
  const sqlCols1280 = await page.locator('.tiana-sql-layout').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  assert.equal(sqlCols1280, 2, 'SQL workbench should remain 2 columns at 1280x800 with 280px host sidebar');

  // Shrink to 1024x640 (net 744px < 760px) and 800x520 (net 520px): is-narrow must stack vertically with zero blank left split
  for (const [w, h] of [[1024, 640], [800, 520]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.locator('.tiana-root.is-narrow').waitFor();
    const layout = await page.evaluate(() => {
      const root = document.querySelector('.tiana-root');
      const main = document.querySelector('.tiana-content');
      const bar = document.querySelector('.tiana-narrow-bar');
      return {
        flexDirection: getComputedStyle(root).flexDirection,
        barVisible: bar && getComputedStyle(bar).display !== 'none',
        leftGap: Math.abs(main.getBoundingClientRect().left - root.getBoundingClientRect().left),
      };
    });
    assert.equal(layout.flexDirection, 'column', `expected column layout at ${w}x${h}`);
    assert.equal(layout.barVisible, true, `expected narrow topbar visible at ${w}x${h}`);
    assert.ok(layout.leftGap <= 2, `unexpected left blank split ${layout.leftGap}px at ${w}x${h}`);
  }
});

test('navigation popovers render localized labels, restore focus on Escape, and handle short viewports', async (t) => {
  const { page } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/spaces')) {
      return {
        ok: true,
        currentTenantId: 'sp-1',
        items: [
          { tenantId: 'sp-1', displayName: '默认空间', role: 'owner' },
          { tenantId: 'sp-2', displayName: '团队空间', role: 'member' },
        ],
      };
    }
  }, { width: 1280, height: 800 });
  await page.goto(`${origin}/?section=databases`);

  // Collapse to 52px rail -> open space popover -> verify active space check icon & Escape closes + restores focus
  await page.getByRole('button', { name: '收起导航' }).click();
  const railSpaceBtn = page.locator('.tiana-nav.is-collapsed .tiana-rail-icon-btn').first();
  await railSpaceBtn.click();
  await page.locator('.tiana-rail-popover').waitFor();
  const popoverText = await page.locator('.tiana-rail-popover').innerText();
  assert.ok(!/account\.|space\./.test(popoverText), `raw i18n key leaked in rail space popover: ${popoverText}`);
  assert.ok(await page.locator('.tiana-rail-popover .tiana-space-option.is-current svg').count() >= 1, 'active space in 52px rail should show checkmark icon');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.tiana-rail-popover').count(), 0);
  const focusedAfterSpaceEsc = await page.evaluate(() => document.activeElement?.className || '');
  assert.ok(focusedAfterSpaceEsc.includes('tiana-rail-icon-btn'), 'Escape should restore focus to rail space trigger');

  // Narrow topbar account popover: verify zero raw i18n keys & Escape closes + restores focus
  await page.setViewportSize({ width: 390, height: 844 });
  const acctBtn = page.getByRole('button', { name: '账号菜单' });
  await acctBtn.click();
  await page.locator('.tiana-account-menu-popover').waitFor();
  const acctText = await page.locator('.tiana-account-menu-popover').innerText();
  assert.ok(!/account\.|space\./.test(acctText), `raw i18n key leaked in account popover: ${acctText}`);
  assert.ok(acctText.includes('已连接') || acctText.includes('退出登录'), `expected localized labels in account popover, got: ${acctText}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.tiana-account-menu-popover').count(), 0);

  // Short viewport (853x533): expand nav and ensure nav items have overflow fade cue and unclipped icons
  await page.setViewportSize({ width: 1024, height: 420 });
  await page.getByRole('button', { name: '展开导航' }).click();
  const navCheck = await page.evaluate(() => {
    const items = document.querySelector('.tiana-nav-items');
    const svgs = Array.from(document.querySelectorAll('.tiana-nav-item svg'));
    return {
      hasMoreBelow: items?.classList.contains('has-more-below') ?? false,
      overflows: items ? items.scrollHeight > items.clientHeight + 2 : false,
      minSvgHeight: Math.min(...svgs.map((s) => s.getBoundingClientRect().height)),
    };
  });
  if (navCheck.overflows) {
    assert.equal(navCheck.hasMoreBelow, true, 'overflowing sidebar nav must show has-more-below fade cue');
  }
  assert.ok(navCheck.minSvgHeight >= 15, `nav SVG icon clipped to ${navCheck.minSvgHeight}px`);
});

test('accessible TabBar keyboard navigation, long-name truncation, custom Switch, and WCAG >= 4.5:1 contrast', async (t) => {
  const longName = 'a'.repeat(60);
  const { page } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/instances') && url.searchParams.get('engine') === 'function') {
      return {
        ok: true,
        data: {
          items: [{ id: 'fn-long', display_name: longName, group_name: '默认分组', product_state: 'ACTIVE', enabled: true, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }],
          total_pages: 1,
        },
      };
    }
    if (url.pathname.endsWith('/instances/detail')) {
      return { ok: true, data: { instance: { id: 'fn-long', display_name: longName, product_state: 'ACTIVE', enabled: true, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }, revision: '1' } };
    }
    if (url.pathname.endsWith('/third-party/catalog')) {
      return {
        ok: true,
        data: {
          categories: [{ id: 1, slug: 'speech', name: '语音服务', description: '语音识别', order: 1, eligible: true, enabled: false }],
          providers: [],
          apis: [],
        },
      };
    }
  }, { width: 1280, height: 800 });

  await page.goto(`${origin}/?section=functions`);
  await page.locator('tbody tr .tiana-c-name-ellipsis').waitFor();
  await page.locator('tbody tr td:nth-child(2)').waitFor();

  // Long unbreakable name truncates and group cell stays single-line
  const trunc = await page.evaluate(() => {
    const btn = document.querySelector('.tiana-c-name-ellipsis');
    const groupTd = document.querySelector('tbody tr td:nth-child(2)');
    return {
      overflow: getComputedStyle(btn).overflow,
      textOverflow: getComputedStyle(btn).textOverflow,
      whiteSpace: getComputedStyle(btn).whiteSpace,
      groupNoWrap: getComputedStyle(groupTd).whiteSpace,
    };
  });
  assert.equal(trunc.overflow, 'hidden');
  assert.equal(trunc.textOverflow, 'ellipsis');
  assert.equal(trunc.whiteSpace, 'nowrap');
  assert.equal(trunc.groupNoWrap, 'nowrap');

  // Open detail & test TabBar ArrowRight / Home / End + roving tabIndex
  await page.locator('.tiana-c-name-ellipsis').click();
  await page.getByRole('tab', { name: '概览' }).waitFor();
  await page.getByRole('tab', { name: '概览' }).focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.getByRole('tab', { name: '源码' }).getAttribute('aria-selected'), 'true');
  assert.equal(await page.getByRole('tab', { name: '源码' }).getAttribute('tabindex'), '0');
  assert.equal(await page.getByRole('tab', { name: '概览' }).getAttribute('tabindex'), '-1');
  await page.keyboard.press('End');
  assert.equal(await page.getByRole('tab', { name: '调用测试' }).getAttribute('aria-selected'), 'true');
  await page.keyboard.press('Home');
  assert.equal(await page.getByRole('tab', { name: '概览' }).getAttribute('aria-selected'), 'true');

  // Verify WCAG >= 4.5:1 contrast in Light (all-white DSH layers) and Dark themes
  const checkContrast = async (themeCss, label) => {
    await page.addStyleTag({ content: themeCss });
    const ratios = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const parseColor = (str) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = '#000000';
        ctx.fillStyle = str;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
        return [r, g, b, a / 255];
      };
      const blend = (fg, bg) => {
        const a = fg[3];
        return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1];
      };
      const lum = ([r, g, b]) => {
        const c = [r, g, b].map((v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      const cr = (c1, c2) => {
        const l1 = lum(c1);
        const l2 = lum(c2);
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      };
      const baseBg = parseColor(getComputedStyle(document.body).backgroundColor);
      const measure = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const st = getComputedStyle(el);
        const fg = parseColor(st.color);
        const bg = blend(parseColor(st.backgroundColor), baseBg);
        return Number(cr(fg, bg).toFixed(2));
      };
      return {
        badge: measure('.tiana-c-badge'),
        warn: measure('.tiana-btn-warn'),
        danger: measure('.tiana-btn-danger'),
        navGroup: measure('.tiana-nav-group-label'),
      };
    });
    for (const [k, v] of Object.entries(ratios)) {
      if (v !== null) assert.ok(v >= 4.5, `${label} ${k} contrast ${v}:1 is below 4.5:1`);
    }
  };

  await checkContrast(
    'body { background: #ffffff; --dsw-alias-bg-base: #ffffff; --dsw-alias-bg-layer-1: #ffffff; --dsw-alias-bg-layer-2: #ffffff; --dsw-alias-label-primary: #1a1a1a; --dsw-alias-label-secondary: #595959; --dsw-alias-brand-primary: #1677ff; --dsw-alias-status-success: #52c41a; --dsw-alias-status-warning: #faad14; --dsw-alias-status-danger: #ff4d4f; }',
    'light',
  );
  await checkContrast(
    'body { background: #141414; --dsw-alias-bg-base: #141414; --dsw-alias-bg-layer-1: #1f1f1f; --dsw-alias-bg-layer-2: #262626; --dsw-alias-label-primary: #f5f5f5; --dsw-alias-label-secondary: #b3b3b3; --dsw-alias-brand-primary: #4096ff; --dsw-alias-status-success: #73d13d; --dsw-alias-status-warning: #ffc53d; --dsw-alias-status-danger: #ff4d4f; }',
    'dark',
  );

  // Custom accessible Switch in Third-Party view
  await page.getByRole('button', { name: '三方服务', exact: true }).click();
  const sw = page.locator('button.tiana-switch[role="switch"]');
  await sw.waitFor();
  assert.equal(await sw.getAttribute('aria-checked'), 'false');
});

test('dark Switch contrast, SQL sidebar long-table ellipsis, error alert contrast, and narrow 2-row param editor', async (t) => {
  const longTable = 'very_long_unbreakable_table_name_for_sidebar_overflow_test_0123456789';
  const { page } = await setup(t, async (url) => {
    if (url.pathname.endsWith('/third-party/catalog')) {
      return {
        ok: true,
        data: {
          categories: [{ id: 1, slug: 'speech', name: '语音服务', description: '语音识别', order: 1, eligible: true, enabled: true }],
          providers: [],
          apis: [],
        },
      };
    }
    if (url.pathname.endsWith('/instances') && url.searchParams.get('product_family') === 'classic') {
      return { ok: true, data: { items: [{ id: 'db-overflow', display_name: '表名测试库', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-overflow', created_at: '2026-01-01T00:00:00Z' }], total_pages: 1 } };
    }
    if (url.pathname.endsWith('/instances') && url.searchParams.get('engine') === 'function') {
      return { ok: true, data: { items: [{ id: 'fn-config', display_name: '配置测试函数', product_state: 'ACTIVE', enabled: true, created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }], total_pages: 1 } };
    }
    if (url.pathname.endsWith('/instances/detail')) {
      const id = url.searchParams.get('id');
      return { ok: true, data: { instance: { id, display_name: id === 'db-overflow' ? '表名测试库' : '配置测试函数', product_state: 'ACTIVE', enabled: true, endpoint_id: 'ep-overflow', created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-01T00:00:00Z' }, revision: '1' } };
    }
    if (url.pathname.endsWith('/branches')) {
      return { ok: true, data: { items: [{ branch_id: 'b-main', name: 'main', root: true, protected: true, endpoint_id: 'ep-overflow' }] } };
    }
    if (url.pathname.endsWith('/databases/query')) {
      return { ok: true, data: { columns: ['name'], rows: [[longTable]], rowsAffected: 0, durationMs: 2 } };
    }
    if (url.pathname.endsWith('/functions/parameters')) {
      return { ok: false, status: 500, error: { code: 'ERR', message: '模拟配置加载错误' } };
    }
  }, { width: 1280, height: 800 });

  // 1. Dark mode checked Switch thumb contrast against monochrome white brand track
  await page.goto(`${origin}/?section=third-party`);
  await page.locator('button.tiana-switch[aria-checked="true"]').waitFor();
  await page.addStyleTag({
    content: 'body { background: #141414; --dsw-alias-bg-base: #141414; --dsw-alias-bg-layer-1: #1f1f1f; --dsw-alias-label-primary: #f5f5f5; --dsw-alias-brand-primary: #ffffff; }',
  });
  const switchContrast = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const rgb = (str) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = str;
      ctx.fillRect(0, 0, 1, 1);
      return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
    };
    const lum = ([r, g, b]) => {
      const c = [r, g, b].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
      return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const track = document.querySelector('button.tiana-switch[aria-checked="true"]');
    const thumb = track.querySelector('.tiana-switch-thumb');
    const l1 = lum(rgb(getComputedStyle(track).backgroundColor));
    const l2 = lum(rgb(getComputedStyle(thumb).backgroundColor));
    return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
  });
  assert.ok(switchContrast >= 4.5, `dark checked switch thumb contrast ${switchContrast}:1 is too low`);

  // 2. SQL workbench sidebar long table name stays within clientWidth with ellipsis + title
  await page.getByRole('button', { name: '数据存储', exact: true }).click();
  await page.getByRole('button', { name: '表名测试库', exact: true }).click();
  await page.getByRole('tab', { name: '数据查询' }).click();
  await page.locator('.tiana-sql-sidebar button.tiana-c-link-btn').waitFor();
  const sqlSidebar = await page.evaluate(() => {
    const aside = document.querySelector('.tiana-sql-sidebar');
    const btn = aside.querySelector('button.tiana-c-link-btn');
    return {
      overflow: aside.scrollWidth <= aside.clientWidth + 1,
      title: btn.getAttribute('title'),
      textOverflow: getComputedStyle(btn).textOverflow,
      whiteSpace: getComputedStyle(btn).whiteSpace,
    };
  });
  assert.equal(sqlSidebar.overflow, true, 'SQL sidebar should not horizontally overflow');
  assert.equal(sqlSidebar.title, longTable);
  assert.equal(sqlSidebar.textOverflow, 'ellipsis');
  assert.equal(sqlSidebar.whiteSpace, 'nowrap');

  // 3. Error alert contrast >= 4.5:1 in light & dark + 390px fn param row 2-row layout
  await page.getByRole('button', { name: '后端服务', exact: true }).click();
  await page.getByRole('button', { name: '配置测试函数', exact: true }).click();
  await page.getByRole('tab', { name: '配置' }).click();
  await page.locator('.tiana-c-alert.is-error').waitFor();

  const measureErrorAlert = async (css, label) => {
    await page.addStyleTag({ content: css });
    const ratio = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const parse = (str) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = str;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
        return [r, g, b, a / 255];
      };
      const blend = (fg, bg) => [fg[0] * fg[3] + bg[0] * (1 - fg[3]), fg[1] * fg[3] + bg[1] * (1 - fg[3]), fg[2] * fg[3] + bg[2] * (1 - fg[3])];
      const lum = ([r, g, b]) => {
        const c = [r, g, b].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      const el = document.querySelector('.tiana-c-alert.is-error');
      const base = parse(getComputedStyle(document.body).backgroundColor);
      const bg = blend(parse(getComputedStyle(el).backgroundColor), base);
      const fg = parse(getComputedStyle(el).color);
      const l1 = lum(fg);
      const l2 = lum(bg);
      return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
    });
    assert.ok(ratio >= 4.5, `${label} .tiana-c-alert.is-error contrast ${ratio}:1 is below 4.5:1`);
  };
  await measureErrorAlert('body { background: #ffffff; --dsw-alias-bg-base: #ffffff; --dsw-alias-bg-layer-1: #ffffff; --dsw-alias-label-primary: #1a1a1a; --dsw-alias-state-error-primary: #ef4444; }', 'light');
  await measureErrorAlert('body { background: #141414; --dsw-alias-bg-base: #141414; --dsw-alias-bg-layer-1: #1f1f1f; --dsw-alias-label-primary: #f5f5f5; --dsw-alias-state-error-primary: #ef4444; }', 'dark');

  // Add a param row and shrink to 390px to verify 2-row layout (child 4 on row 1 col 3)
  await page.getByRole('button', { name: '添加参数' }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.tiana-fn-param-row').waitFor();
  const rowLayout = await page.evaluate(() => {
    const kids = Array.from(document.querySelector('.tiana-fn-param-row').children).map((el) => Math.round(el.getBoundingClientRect().top));
    const distinctRows = new Set(kids.map((y) => Math.round(y / 12))).size;
    return { kids, distinctRows, delOnRow1: Math.abs(kids[3] - kids[0]) <= 8, valBelowRow1: kids[2] > kids[0] + 20 };
  });
  assert.equal(rowLayout.distinctRows, 2, `expected 2 rows in 390px param editor, got ${JSON.stringify(rowLayout)}`);
  assert.equal(rowLayout.delOnRow1, true, 'delete button (4th child) should sit on row 1 col 3');
  assert.equal(rowLayout.valBelowRow1, true, 'value input (3rd child) should span row 2');
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('published host installs offline without dependencies or lifecycle scripts', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'dsh-tiana-package-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const npm = process.env.npm_execpath;
  const [pkg] = JSON.parse(execFileSync(process.execPath, [
    npm, 'pack', '--ignore-scripts', '--json', '--pack-destination', cwd,
  ], { encoding: 'utf8' }));
  writeFileSync(join(cwd, 'package.json'), '{}');
  execFileSync(process.execPath, [
    npm, 'install', '--offline', '--ignore-scripts', '--no-audit',
    '--cache', join(cwd, 'cache'), join(cwd, pkg.filename),
  ], { cwd });
  const manifest = JSON.parse(execFileSync(process.execPath, [
    '--input-type=module', '-e', `
      await import('@tianacloud/dsh-tiana');
      const pkg = await import('@tianacloud/dsh-tiana/package.json', { with: { type: 'json' } });
      console.log(JSON.stringify(pkg.default));
    `,
  ], { cwd, encoding: 'utf8' }));
  for (const key of ['dependencies', 'optionalDependencies', 'peerDependencies']) {
    assert.deepEqual(manifest[key] ?? {}, {});
  }
});

test('bundled libSQL sends SQL through the Tiana transport', async () => {
  const { createClient, createTianaFetch } = await import('../dist/sdk.js');
  const origin = 'https://ep-01j5c9m7q2v8x4k6n3r0t1w2yz.example.test';
  const stop = new Error('mock gateway reached');
  const fetch = createTianaFetch({
    origin,
    tianaToken: 'test',
    requestBodyMode: 'buffered',
    fetch: async (input, init) => {
      const request = new Request(input, init);
      assert.equal(request.method, 'POST');
      assert.equal(request.url, origin + '/v1/fetch');
      assert.ok(request.headers.has('authorization'));
      throw stop;
    },
  });
  const client = createClient({ url: origin, fetch });
  try {
    await assert.rejects(client.execute('SELECT 1'), error => error === stop);
  } finally {
    client.close();
  }
});

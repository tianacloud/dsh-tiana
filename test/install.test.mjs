import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { test } from 'node:test';

import {
  bootstrap,
  CHINA_MIRROR_REGISTRY,
  decodeProcessOutput,
  getBootstrapSnapshot,
  isTianaOnPath,
  normalizeRegistryOverride,
  npmGlobalBinDir,
  pluginCliBinDir,
  pluginCliDir,
  resetBootstrapStateForTests,
  resolveBundledPnpm,
  resolveNpmGlobalPrefix,
  resolveTianaEnv,
  runCommand,
  SKILL_NAMES,
  waitForCliReady,
} from '../install.js';
import { authStatus, loginStart, registerTianaRoutes } from '../tiana-api.js';

async function makeHome() {
  const dir = await mkdtemp(join(tmpdir(), 'tiana-bootstrap-test-'));
  return { dir, env: { DSH_HOME: dir, PATH: process.env.PATH ?? '' } };
}

async function createSkills(root) {
  for (const name of SKILL_NAMES) {
    const directory = join(root, 'skills', name);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'SKILL.md'), `# ${name}\n`, 'utf8');
  }
}

function makeRunner(options = {}) {
  const {
    cliInitially = true,
    installCli = true,
    installSkills = true,
    initialVersion = '1.0.30',
    installedVersion = '1.0.30',
    npmPrefix,
    npmMissing = false,
    failLocalCliRegistry = false,
    failLocalSkillsRegistry = false,
    onCall,
  } = options;
  const calls = [];
  let cliPresent = cliInitially;
  let cliVersion = initialVersion;

  const run = async (command, args, runOptions = {}) => {
    calls.push({ command, args, env: runOptions.env, timeoutMs: runOptions.timeoutMs });
    if (onCall) await onCall({ command, args, env: runOptions.env, calls });

    if (command.endsWith('npm') && args[0] === 'prefix' && args[1] === '-g') {
      if (npmMissing) throw Object.assign(new Error('spawn npm ENOENT'), { code: 'ENOENT' });
      if (npmPrefix === undefined) return { code: 1, stdout: '', stderr: '' };
      return { code: 0, stdout: `${npmPrefix}\n`, stderr: '' };
    }
    if (command.endsWith('tiana') && args[0] === 'version') {
      if (!cliPresent) {
        throw Object.assign(new Error('spawn tiana ENOENT'), { code: 'ENOENT' });
      }
      return { code: 0, stdout: `tiana ${cliVersion} (helper-contract 3)\n`, stderr: '' };
    }
    if (command.endsWith('pnpm') && args[0] === 'add') {
      const isMirror = args.some((arg) => arg.includes(CHINA_MIRROR_REGISTRY));
      if (failLocalCliRegistry && !isMirror) {
        return { code: 1, stdout: '', stderr: 'ETIMEDOUT fetching default registry' };
      }
      if (!installCli) return { code: 1, stdout: '', stderr: 'pnpm install failed' };
      cliPresent = true;
      cliVersion = installedVersion;
      return { code: 0, stdout: '', stderr: '' };
    }
    if (command.endsWith('npm') && args[0] === 'install') {
      if (npmMissing) throw Object.assign(new Error('spawn npm ENOENT'), { code: 'ENOENT' });
      const isMirror = args.some((arg) => arg.includes(CHINA_MIRROR_REGISTRY));
      if (failLocalCliRegistry && !isMirror) {
        return { code: 1, stdout: '', stderr: 'ETIMEDOUT fetching default registry' };
      }
      if (!installCli) return { code: 1, stdout: '', stderr: 'npm install failed' };
      cliPresent = true;
      cliVersion = installedVersion;
      return { code: 0, stdout: '', stderr: '' };
    }
    if (
      (command.endsWith('npx') && args.includes('install')) ||
      (command.endsWith('pnpm') && args[0] === 'dlx')
    ) {
      const isMirror = args.some((arg) => arg.includes(CHINA_MIRROR_REGISTRY))
        || runOptions.env?.npm_config_registry === CHINA_MIRROR_REGISTRY;
      if (failLocalSkillsRegistry && !isMirror) {
        return { code: 1, stdout: '', stderr: 'ETIMEDOUT fetching skills' };
      }
      if (!installSkills) return { code: 1, stdout: '', stderr: 'skills install failed' };
      await createSkills(runOptions.env.DSH_HOME);
      return { code: 0, stdout: '', stderr: '' };
    }
    throw new Error(`unexpected command: ${command} ${args.join(' ')}`);
  };

  return { run, calls };
}

test('fresh home installs the CLI and DSH-only skills using local registry first without hardcoded npmjs.org', async (t) => {
  resetBootstrapStateForTests();
  const { dir } = await makeHome();
  const prefix = join(dir, 'npm-global');
  const prefixBin = join(prefix, 'bin');
  await mkdir(prefixBin, { recursive: true });
  t.after(() => rm(dir, { recursive: true, force: true }));
  const env = { DSH_HOME: dir, PATH: '' };
  const { run, calls } = makeRunner({
    cliInitially: false,
    npmPrefix: prefix,
    onCall: async ({ command, args }) => {
      if (command.endsWith('npm') && args[0] === 'install') {
        await writeFile(join(prefixBin, process.platform === 'win32' ? 'tiana.cmd' : 'tiana'), '#!/bin/sh\nexit 0\n', { mode: 0o755 });
      }
    },
  });

  const state = await bootstrap({ env, run, log: () => {} });

  assert.equal(state.status, 'ok');
  assert.equal(state.cli.installed, true);
  assert.equal(state.cli.version, '1.0.30');
  assert.equal(state.cli.registry, 'local');
  assert.equal(state.skills.installed, true);
  assert.equal(state.skillsDir, join(dir, 'skills'));

  const npmInstall = calls.find((call) => call.command.endsWith('npm') && call.args[0] === 'install');
  assert.ok(npmInstall, 'npm install should run as primary');
  assert.equal(npmInstall.args.some((arg) => arg.includes('registry.npmjs.org')), false);
  assert.equal(npmInstall.args.some((arg) => arg.startsWith('--registry=')), false);
  assert.equal(npmInstall.env.npm_config_fetch_retries, '1');
  assert.equal(npmInstall.env.npm_config_fetch_timeout, '15000');

  assert.ok(calls.some((call) => call.command.endsWith('npx') && call.args.includes('install')));
  for (const name of SKILL_NAMES) {
    assert.ok(existsSync(join(dir, 'skills', name, 'SKILL.md')), `${name} installed`);
  }

  const persisted = JSON.parse(await readFile(join(dir, 'tiana-plugin', 'install-state.json'), 'utf8'));
  assert.equal(persisted.status, 'ok');
  assert.equal(persisted.cli.version, '1.0.30');
  assert.equal(persisted.cli.binDir, npmGlobalBinDir(prefix));
  assert.equal(persisted.cli.registry, 'local');
  assert.equal(persisted.steps.length, 3);
  assert.ok(persisted.steps.every((step) => step.status === 'done'));
});

test('local registry failure falls back to China mirror for both CLI and skills', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  const prefix = join(dir, 'npm-global');
  await mkdir(join(prefix, 'bin'), { recursive: true });
  t.after(() => rm(dir, { recursive: true, force: true }));

  const snapshots = [];
  const { run, calls } = makeRunner({
    cliInitially: false,
    npmPrefix: prefix,
    failLocalCliRegistry: true,
    failLocalSkillsRegistry: true,
    onCall: ({ command, args }) => {
      if (args.some((arg) => arg.includes(CHINA_MIRROR_REGISTRY))) {
        snapshots.push({ command, snapshot: getBootstrapSnapshot() });
      }
    },
  });

  const state = await bootstrap({ env, run, log: () => {} });
  assert.equal(state.status, 'ok');
  assert.equal(state.cli.registry, 'china-mirror');
  assert.equal(state.skills.registry, 'china-mirror');

  const npmCalls = calls.filter((call) => call.command.endsWith('npm') && call.args[0] === 'install');
  assert.equal(npmCalls.length, 2);
  assert.equal(npmCalls[0].args.some((arg) => arg.startsWith('--registry=')), false);
  assert.equal(npmCalls[0].env.npm_config_registry, undefined);
  assert.ok(npmCalls[1].args.includes(`--registry=${CHINA_MIRROR_REGISTRY}`));
  assert.equal(npmCalls[1].env.npm_config_registry, CHINA_MIRROR_REGISTRY);

  const npxCalls = calls.filter((call) => call.command.endsWith('npx'));
  assert.equal(npxCalls.length, 2);
  assert.equal(npxCalls[0].args.some((arg) => arg.startsWith('--registry=')), false);
  assert.ok(npxCalls[1].args.includes(`--registry=${CHINA_MIRROR_REGISTRY}`));
  assert.equal(npxCalls[1].env.npm_config_registry, CHINA_MIRROR_REGISTRY);

  assert.ok(snapshots.some((s) => s.snapshot.registry === 'china-mirror'
    && s.snapshot.steps.find((st) => st.id === 'install_cli')?.detail === 'china-mirror'));
  assert.ok(snapshots.some((s) => s.snapshot.steps.find((st) => st.id === 'install_skills')?.detail === 'china-mirror'));
});

test('mirror fallback is skipped when user already configured npmmirror', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const testEnv = {
    ...env,
    npm_config_registry: `${CHINA_MIRROR_REGISTRY}/`,
    npm_config_fetch_retries: '3',
    npm_config_fetch_timeout: '45000',
  };
  const { run, calls } = makeRunner({ cliInitially: false, installCli: false });

  await assert.rejects(() => bootstrap({ env: testEnv, run, log: () => {} }), /exited with 1/);
  const npmCalls = calls.filter((call) => call.command.endsWith('npm') && call.args[0] === 'install');
  assert.equal(npmCalls.length, 1, 'should not retry mirror when already configured');
  assert.equal(npmCalls[0].env.npm_config_fetch_retries, '3', 'preserve user retry override');
  assert.equal(npmCalls[0].env.npm_config_fetch_timeout, '45000', 'preserve user timeout override');
});

test('an already-ready home marks snapshot non-blocking immediately while refreshing CLI and skills', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  env.TIANA_FROM = 'other-host';
  t.after(() => rm(dir, { recursive: true, force: true }));
  await createSkills(dir);

  let snapshotDuringInstall = null;
  const { run, calls } = makeRunner({
    onCall: ({ command, args }) => {
      if (command.endsWith('npm') && args[0] === 'install') {
        snapshotDuringInstall = getBootstrapSnapshot();
      }
    },
  });

  const state = await bootstrap({ env, run, log: () => {} });

  assert.equal(state.status, 'ok');
  assert.equal(state.cli.upgraded, true);
  assert.equal(state.skills.installed, true);
  assert.ok(snapshotDuringInstall);
  assert.equal(snapshotDuringInstall.blocking, false, 'already-ready home must not block UI');
  assert.equal(snapshotDuringInstall.ready, true);
  assert.equal(snapshotDuringInstall.cliVersion, '1.0.30');

  assert.ok(calls.some((call) => call.args.includes('@tianacloud/cli@latest')));
  assert.ok(calls.some((call) => call.args.includes('@tianacloud/agent-skills@latest')));
  const versionCalls = calls.filter((call) => call.command.endsWith('tiana'));
  assert.equal(versionCalls.length, 2);
  for (const call of versionCalls) assert.equal(call.env.TIANA_FROM, 'dsh');
  assert.equal(env.TIANA_FROM, 'other-host');
});

test('missing skills are installed and an existing CLI is refreshed', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const { run, calls } = makeRunner();

  const state = await bootstrap({ env, run, log: () => {} });

  assert.equal(state.status, 'ok');
  assert.equal(state.cli.upgraded, true);
  assert.equal(state.skills.installed, true);
  assert.ok(calls.some((call) => call.command.endsWith('npx')));
});

test('an old CLI is upgraded before skills are installed', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const { run } = makeRunner({ initialVersion: '1.0.29', installedVersion: '1.0.30' });

  const state = await bootstrap({ env, run, log: () => {} });

  assert.equal(state.status, 'ok');
  assert.equal(state.cli.upgraded, true);
  assert.equal(state.cli.version, '1.0.30');
  assert.equal(state.skills.installed, true);
});

test('pnpm fallback is given a usable PNPM_HOME when npm is unavailable', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const bin = join(dir, 'bin');
  await mkdir(bin, { recursive: true });
  await writeFile(join(bin, 'pnpm'), '#!/bin/sh\nexit 0\n', { mode: 0o755 });
  const testEnv = { ...env, PATH: `${bin}${delimiter}${process.env.PATH ?? ''}` };
  const { run, calls } = makeRunner({ cliInitially: false, npmMissing: true });

  const state = await bootstrap({ env: testEnv, run, log: () => {} });

  assert.equal(state.status, 'ok');
  const npmInstallCalls = calls.filter((call) => call.command.endsWith('npm') && call.args[0] === 'install');
  assert.equal(npmInstallCalls.length, 1, 'ENOENT skips npm mirror pass');
  const pnpmCall = calls.find((call) => call.command.endsWith('pnpm') && call.args[0] === 'add');
  assert.ok(pnpmCall);
  assert.equal(pnpmCall.env.PNPM_HOME, bin);
});

test('a failed CLI install sets blocking error snapshot and retry recovers to ready', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const failing = makeRunner({ cliInitially: false, installCli: false });

  await assert.rejects(
    () => bootstrap({ env, run: failing.run, log: () => {} }),
    /exited with 1|No package manager/,
  );

  const errorSnapshot = getBootstrapSnapshot();
  assert.equal(errorSnapshot.phase, 'error');
  assert.equal(errorSnapshot.blocking, true);
  assert.equal(errorSnapshot.ready, false);
  assert.equal(errorSnapshot.steps.find((s) => s.id === 'check_cli')?.status, 'done');
  assert.equal(errorSnapshot.steps.find((s) => s.id === 'check_cli')?.detail, 'missing');
  assert.equal(errorSnapshot.steps.find((s) => s.id === 'install_cli')?.status, 'error');
  assert.equal(errorSnapshot.steps.find((s) => s.id === 'install_skills')?.status, 'pending');

  const persisted = JSON.parse(await readFile(join(dir, 'tiana-plugin', 'install-state.json'), 'utf8'));
  assert.equal(persisted.status, 'error');
  assert.match(persisted.error, /exited with 1|No package manager/);
  assert.equal(existsSync(join(dir, 'skills', 'tiana', 'SKILL.md')), false);

  const succeeding = makeRunner({ cliInitially: false, installedVersion: '1.0.35' });
  const recovered = await bootstrap({ env, run: succeeding.run, log: () => {} });
  assert.equal(recovered.status, 'ok');
  const readySnapshot = getBootstrapSnapshot();
  assert.equal(readySnapshot.phase, 'ready');
  assert.equal(readySnapshot.blocking, false);
  assert.equal(readySnapshot.ready, true);
  assert.equal(readySnapshot.cliVersion, '1.0.35');
  assert.equal(readySnapshot.error, null);
});

test('bootstrap does not accept latest if it still lacks site pagination', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const { run } = makeRunner({ initialVersion: '1.0.25', installedVersion: '1.0.29' });
  await assert.rejects(bootstrap({ env, run }), /below the required 1.0.30/);
  const state = JSON.parse(await readFile(join(dir, 'tiana-plugin', 'install-state.json'), 'utf8'));
  assert.equal(state.status, 'error');
});

test('existing skills are refreshed and a newer latest CLI is selected above the minimum', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  await createSkills(dir);
  await writeFile(join(dir, 'skills', 'tiana', 'SKILL.md'), '# old version');
  const { run } = makeRunner({ initialVersion: '1.0.30', installedVersion: '1.0.31' });
  const state = await bootstrap({ env, run });
  assert.equal(state.cli.version, '1.0.31');
  assert.equal(state.skills.installed, true);
  assert.notEqual(await readFile(join(dir, 'skills', 'tiana', 'SKILL.md'), 'utf8'), '# old version');
});

test('resolveNpmGlobalPrefix and resolveTianaEnv prepend npm prefix bin dir for POSIX and Windows Path keys', async (t) => {
  resetBootstrapStateForTests();
  const root = await mkdtemp(join(tmpdir(), 'tiana-prefix-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));

  const posixPrefix = join(root, 'posix-prefix');
  const posixBin = join(posixPrefix, 'bin');
  await mkdir(posixBin, { recursive: true });
  await writeFile(join(posixBin, 'tiana'), '#!/bin/sh\nexit 0\n', { mode: 0o755 });

  const posixRun = async (_cmd, args) => {
    assert.deepEqual(args, ['prefix', '-g']);
    return { code: 0, stdout: `  ${posixPrefix}\n`, stderr: '' };
  };
  assert.equal(await resolveNpmGlobalPrefix({ env: { PATH: '/usr/bin' }, run: posixRun }), posixPrefix);
  assert.equal(npmGlobalBinDir(posixPrefix, 'linux'), posixBin);

  const posixEnv = await resolveTianaEnv({
    env: { PATH: '/usr/bin' },
    run: posixRun,
    platform: 'linux',
  });
  assert.equal(posixEnv.TIANA_FROM, 'dsh');
  assert.equal(posixEnv.PATH, `${posixBin}:/usr/bin`);
  assert.equal(isTianaOnPath(posixEnv, 'linux'), true);

  // Already present on PATH is not duplicated
  const dedupedPosix = await resolveTianaEnv({
    env: { PATH: `${posixBin}/:/usr/bin` },
    run: posixRun,
    platform: 'linux',
  });
  assert.equal(dedupedPosix.PATH, `${posixBin}/:/usr/bin`);

  // Windows: case-insensitive Path key, no duplicate PATH key, includes APPDATA/npm, F_OK check on tiana.cmd
  const winPrefix = join(root, 'win-prefix');
  const appData = join(root, 'AppData');
  const appDataNpm = join(appData, 'npm');
  await mkdir(winPrefix, { recursive: true });
  await mkdir(appDataNpm, { recursive: true });
  await writeFile(join(winPrefix, 'tiana.cmd'), '@echo off\r\n', { mode: 0o644 });

  const winRun = async () => ({ code: 0, stdout: `${winPrefix}\r\n`, stderr: '' });
  assert.equal(npmGlobalBinDir(winPrefix, 'win32'), winPrefix);
  const winEnv = await resolveTianaEnv({
    env: { Path: 'C:\\Windows\\System32', APPDATA: appData },
    run: winRun,
    platform: 'win32',
  });
  assert.equal(Object.hasOwn(winEnv, 'PATH'), false, 'must not duplicate PATH alongside Path on Windows');
  assert.equal(winEnv.Path, `${winPrefix};${appDataNpm};C:\\Windows\\System32`);
  assert.equal(isTianaOnPath(winEnv, 'win32'), true);
});

test('waitForCliReady resolves once install_cli completes before install_skills finishes', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));
  const releaseCli = Promise.withResolvers();
  const releaseSkills = Promise.withResolvers();
  const cliStarted = Promise.withResolvers();
  const skillsStarted = Promise.withResolvers();

  const { run } = makeRunner({
    cliInitially: false,
    onCall: async ({ command, args }) => {
      if (command.endsWith('npm') && args[0] === 'install') {
        cliStarted.resolve();
        await releaseCli.promise;
      }
      if (command.endsWith('npx')) {
        skillsStarted.resolve();
        await releaseSkills.promise;
      }
    },
  });

  const bootPromise = bootstrap({ env, run, log: () => {} });
  await cliStarted.promise;

  let cliWaitedResolved = false;
  const waiter = waitForCliReady().then(() => { cliWaitedResolved = true; });
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(cliWaitedResolved, false, 'waitForCliReady should still wait during install_cli');

  releaseCli.resolve();
  await skillsStarted.promise;
  await waiter;
  assert.equal(cliWaitedResolved, true, 'waitForCliReady resolves once CLI is installed');

  releaseSkills.resolve();
  const state = await bootPromise;
  assert.equal(state.status, 'ok');
});

test('non-JSON non-zero exit normalizes to CLI_MISSING when CLI is off PATH and CLI_FAILED when on PATH', async (t) => {
  resetBootstrapStateForTests();
  const root = await mkdtemp(join(tmpdir(), 'tiana-cli-error-norm-'));
  const previousPath = process.env.PATH;
  const previousHome = process.env.DSH_HOME;
  t.after(async () => {
    if (previousPath === undefined) delete process.env.PATH;
    else process.env.PATH = previousPath;
    if (previousHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previousHome;
    await rm(root, { recursive: true, force: true });
  });

  const emptyBin = join(root, 'empty-bin');
  await mkdir(emptyBin, { recursive: true });
  process.env.PATH = emptyBin;
  process.env.DSH_HOME = join(root, 'home');

  // Simulate Windows shell: true when tiana.cmd is missing: exits code 1 with non-JSON stderr
  const missingShellRunner = async (command, args) => {
    if (command.endsWith('npm') && args[0] === 'prefix') return { code: 1, stdout: '', stderr: '' };
    return { code: 1, stdout: '', stderr: "'tiana.cmd' is not recognized as an internal or external command.\r\n" };
  };

  const statusMissing = await authStatus({ run: missingShellRunner });
  assert.equal(statusMissing.loggedIn, false);
  assert.equal(statusMissing.error?.code, 'CLI_MISSING');

  const loginMissing = await loginStart({ run: missingShellRunner });
  assert.equal(loginMissing.loggedIn, false);
  assert.equal(loginMissing.error?.code, 'CLI_MISSING');

  // Now put an executable tiana on PATH and simulate a non-JSON crash
  const tianaFile = join(emptyBin, process.platform === 'win32' ? 'tiana.cmd' : 'tiana');
  await writeFile(tianaFile, '#!/bin/sh\nexit 1\n', { mode: 0o755 });
  const crashedRunner = async (command, args) => {
    if (command.endsWith('npm') && args[0] === 'prefix') return { code: 1, stdout: '', stderr: '' };
    return { code: 2, stdout: '', stderr: 'fatal: unexpected runtime failure\nstack trace...\n' };
  };

  const statusFailed = await authStatus({ run: crashedRunner });
  assert.equal(statusFailed.loggedIn, false);
  assert.equal(statusFailed.error?.code, 'CLI_FAILED');
  assert.equal(statusFailed.error?.message, 'fatal: unexpected runtime failure');

  const loginFailed = await loginStart({ run: crashedRunner });
  assert.equal(loginFailed.error?.code, 'CLI_FAILED');
  assert.equal(loginFailed.error?.message, 'fatal: unexpected runtime failure');
});

test('bootstrap Fetch routes expose snapshot and trigger non-blocking retry', async (t) => {
  resetBootstrapStateForTests();
  const routes = new Map();
  const connection = {
    fetch: {
      register(route) {
        routes.set(route.path, route);
        return async () => { routes.delete(route.path); };
      },
    },
  };
  let retried = 0;
  const dispose = registerTianaRoutes(connection, {
    retryBootstrap: () => { retried += 1; },
  });
  t.after(dispose);

  const getRes = await routes.get('/api/tiana/bootstrap').fetch(new Request('http://dsh.internal/api/tiana/bootstrap'));
  assert.equal(getRes.status, 200);
  const getBody = await getRes.json();
  assert.equal(getBody.ok, true);
  assert.equal(getBody.phase, 'idle');
  assert.equal(getBody.blocking, false);
  assert.equal(getBody.steps.length, 3);

  const retryRes = await routes.get('/api/tiana/bootstrap/retry').fetch(
    new Request('http://dsh.internal/api/tiana/bootstrap/retry', { method: 'POST' }),
  );
  assert.equal(retryRes.status, 200);
  const retryBody = await retryRes.json();
  assert.equal(retryBody.ok, true);
  assert.equal(retried, 1);
});

test('normalizeRegistryOverride accepts canonical http(s) registries and rejects unsafe inputs', () => {
  assert.deepEqual(normalizeRegistryOverride(undefined), { ok: true, registry: undefined });
  assert.deepEqual(normalizeRegistryOverride(null), { ok: true, registry: undefined });
  assert.deepEqual(normalizeRegistryOverride(''), { ok: true, registry: undefined });
  assert.deepEqual(normalizeRegistryOverride('   '), { ok: true, registry: undefined });

  assert.deepEqual(
    normalizeRegistryOverride('https://registry.npmmirror.com/'),
    { ok: true, registry: 'https://registry.npmmirror.com' },
  );
  assert.deepEqual(
    normalizeRegistryOverride('  https://mirrors.cloud.tencent.com/npm///  '),
    { ok: true, registry: 'https://mirrors.cloud.tencent.com/npm' },
  );
  assert.deepEqual(
    normalizeRegistryOverride('http://127.0.0.1:4873/'),
    { ok: true, registry: 'http://127.0.0.1:4873' },
  );
  assert.deepEqual(
    normalizeRegistryOverride('https://npm.internal.example:8443/repository/npm-group/'),
    { ok: true, registry: 'https://npm.internal.example:8443/repository/npm-group' },
  );

  const invalidCases = [
    123,
    {},
    'not-a-url',
    'file:///tmp/registry',
    'ftp://registry.example.com',
    'https://user:pass@registry.example.com',
    'https://registry.example.com?foo=bar',
    'https://registry.example.com/?',
    'https://registry.example.com#section',
    'https://registry.example.com/#',
    'https://registry.example.com/npm --other',
    'https://registry.example.com/npm&whoami',
    'https://registry.example.com/npm|cat',
    'https://registry.example.com/npm;ls',
    'https://registry.example.com/npm^dir',
    'https://registry.example.com/npm%PATH%',
    'https://registry.example.com/npm$(id)',
    `https://registry.example.com/${'a'.repeat(250)}`,
  ];
  for (const input of invalidCases) {
    const parsed = normalizeRegistryOverride(input);
    assert.equal(parsed.ok, false, `expected invalid registry for ${JSON.stringify(input)}`);
    assert.equal(typeof parsed.error, 'string');
    assert.ok(parsed.error.length > 0);
  }
});

test('bootstrap with custom registry force-overrides CLI and skills without fallback and records custom detail', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  const prefix = join(dir, 'npm-global');
  await mkdir(join(prefix, 'bin'), { recursive: true });
  t.after(() => rm(dir, { recursive: true, force: true }));

  const forced = 'https://mirrors.cloud.tencent.com/npm';
  const snapshots = [];
  const { run, calls } = makeRunner({
    cliInitially: false,
    npmPrefix: prefix,
    onCall: ({ command, args }) => {
      if ((command.endsWith('npm') && args[0] === 'install') || command.endsWith('npx')) {
        snapshots.push({ command, snapshot: getBootstrapSnapshot() });
      }
    },
  });

  const state = await bootstrap({
    env: { ...env, NPM_CONFIG_REGISTRY: 'https://registry.npmjs.org' },
    run,
    log: () => {},
    registry: `${forced}/`,
  });

  assert.equal(state.status, 'ok');
  assert.equal(state.customRegistry, forced);
  assert.equal(state.cli.registry, 'custom');
  assert.equal(state.cli.customRegistry, forced);
  assert.equal(state.skills.registry, 'custom');
  assert.equal(state.skills.customRegistry, forced);

  const npmCalls = calls.filter((call) => call.command.endsWith('npm') && call.args[0] === 'install');
  assert.equal(npmCalls.length, 1, 'forced registry runs a single npm pass');
  assert.ok(npmCalls[0].args.includes(`--registry=${forced}`));
  assert.equal(npmCalls[0].env.npm_config_registry, forced);
  assert.equal(npmCalls[0].env.NPM_CONFIG_REGISTRY, undefined);

  const npxCalls = calls.filter((call) => call.command.endsWith('npx'));
  assert.equal(npxCalls.length, 1, 'forced registry runs a single npx pass');
  assert.ok(npxCalls[0].args.includes(`--registry=${forced}`));
  assert.equal(npxCalls[0].env.npm_config_registry, forced);

  const cliSnap = snapshots.find((entry) => entry.command.endsWith('npm'))?.snapshot;
  assert.ok(cliSnap);
  assert.equal(cliSnap.registry, 'custom');
  assert.equal(cliSnap.customRegistry, forced);
  assert.equal(cliSnap.steps.find((s) => s.id === 'install_cli')?.detail, `custom:${forced}`);

  const skillsSnap = snapshots.find((entry) => entry.command.endsWith('npx'))?.snapshot;
  assert.ok(skillsSnap);
  assert.equal(skillsSnap.steps.find((s) => s.id === 'install_skills')?.detail, `custom:${forced}`);

  const persisted = JSON.parse(await readFile(join(dir, 'tiana-plugin', 'install-state.json'), 'utf8'));
  assert.equal(persisted.customRegistry, forced);
  assert.equal(persisted.cli.customRegistry, forced);
  assert.equal(persisted.skills.customRegistry, forced);
});

test('bootstrap with failing custom registry does not fall back to local or China mirror and preserves customRegistry', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));

  const forced = 'https://mirrors.cloud.tencent.com/npm';
  const { run, calls } = makeRunner({ cliInitially: false, installCli: false });

  await assert.rejects(
    () => bootstrap({ env, run, log: () => {}, registry: forced }),
    /exited with 1/,
  );

  const npmCalls = calls.filter((call) => call.command.endsWith('npm') && call.args[0] === 'install');
  assert.equal(npmCalls.length, 1, 'must not fall back to local or China mirror');
  assert.ok(npmCalls[0].args.includes(`--registry=${forced}`));
  assert.equal(
    calls.some((call) => call.args.some((arg) => arg.includes(CHINA_MIRROR_REGISTRY))),
    false,
    'must never invoke China mirror when custom registry is forced',
  );

  const errorSnapshot = getBootstrapSnapshot();
  assert.equal(errorSnapshot.phase, 'error');
  assert.equal(errorSnapshot.registry, 'custom');
  assert.equal(errorSnapshot.customRegistry, forced);

  await assert.rejects(
    () => bootstrap({ env, run, log: () => {}, registry: 'https://bad.example/?q=1' }),
    (error) => error?.code === 'INVALID_REGISTRY',
  );
});

test('bootstrap with custom registry uses npm_config_registry env without --registry flag on pnpm dlx', async (t) => {
  resetBootstrapStateForTests();
  const { dir, env } = await makeHome();
  t.after(() => rm(dir, { recursive: true, force: true }));

  const forced = 'https://mirrors.cloud.tencent.com/npm';
  const calls = [];
  let cliPresent = false;
  const run = async (command, args, runOptions = {}) => {
    calls.push({ command, args, env: runOptions.env });
    if (command.endsWith('npm') && args[0] === 'prefix') return { code: 1, stdout: '', stderr: '' };
    if (command.endsWith('tiana') && args[0] === 'version') {
      if (!cliPresent) throw Object.assign(new Error('ENOENT'), { code: 'ENOENT' });
      return { code: 0, stdout: 'tiana 1.0.35\n', stderr: '' };
    }
    if (command.endsWith('npm') && args[0] === 'install') {
      cliPresent = true;
      return { code: 0, stdout: '', stderr: '' };
    }
    if (command.endsWith('npx')) {
      throw Object.assign(new Error('spawn npx ENOENT'), { code: 'ENOENT' });
    }
    if (command.endsWith('pnpm') && args[0] === 'dlx') {
      await createSkills(runOptions.env.DSH_HOME);
      return { code: 0, stdout: '', stderr: '' };
    }
    throw new Error(`unexpected: ${command} ${args.join(' ')}`);
  };

  const state = await bootstrap({ env, run, log: () => {}, registry: forced });
  assert.equal(state.status, 'ok');
  const dlxCall = calls.find((call) => call.command.endsWith('pnpm') && call.args[0] === 'dlx');
  assert.ok(dlxCall);
  assert.equal(dlxCall.args.some((arg) => arg.startsWith('--registry=')), false, 'pnpm dlx must not receive --registry flag');
  assert.equal(dlxCall.env.npm_config_registry, forced);
});

test('POST /api/tiana/bootstrap/retry validates registry override and forwards normalized value', async (t) => {
  resetBootstrapStateForTests();
  const routes = new Map();
  const connection = {
    fetch: {
      register(route) {
        routes.set(route.path, route);
        return async () => { routes.delete(route.path); };
      },
    },
  };
  const retryCalls = [];
  const dispose = registerTianaRoutes(connection, {
    retryBootstrap: (opts) => { retryCalls.push(opts); },
  });
  t.after(dispose);

  const route = routes.get('/api/tiana/bootstrap/retry');

  const validRes = await route.fetch(new Request('http://dsh.internal/api/tiana/bootstrap/retry', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ registry: 'https://mirrors.cloud.tencent.com/npm/' }),
  }));
  assert.equal(validRes.status, 200);
  const validBody = await validRes.json();
  assert.equal(validBody.ok, true);
  assert.deepEqual(retryCalls, [{ registry: 'https://mirrors.cloud.tencent.com/npm' }]);

  const queryRes = await route.fetch(new Request(
    'http://dsh.internal/api/tiana/bootstrap/retry?registry=http://127.0.0.1:4873/',
    { method: 'POST' },
  ));
  assert.equal(queryRes.status, 200);
  assert.deepEqual(retryCalls[1], { registry: 'http://127.0.0.1:4873' });

  const invalidRes = await route.fetch(new Request('http://dsh.internal/api/tiana/bootstrap/retry', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ registry: 'https://bad.example/npm&whoami' }),
  }));
  assert.equal(invalidRes.status, 400);
  const invalidBody = await invalidRes.json();
  assert.equal(invalidBody.ok, false);
  assert.equal(invalidBody.error?.code, 'INVALID_REGISTRY');
  assert.equal(retryCalls.length, 2, 'invalid registry must not invoke retryBootstrap');

  const badJsonRes = await route.fetch(new Request('http://dsh.internal/api/tiana/bootstrap/retry', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{bad-json',
  }));
  assert.equal(badJsonRes.status, 400);
  assert.equal((await badJsonRes.json()).error?.code, 'INVALID_REGISTRY');
  assert.equal(retryCalls.length, 2);
});

test('decodeProcessOutput preserves UTF-8 and decodes GBK/CP936 Chinese output without mojibake', async () => {
  assert.equal(decodeProcessOutput(null), '');
  assert.equal(decodeProcessOutput(Buffer.alloc(0)), '');

  const utf8Text = '错误：无法连接镜像源 🌱';
  assert.equal(decodeProcessOutput(Buffer.from(utf8Text, 'utf8')), utf8Text);

  // GBK/CP936 bytes for "'npm' 不是内部或外部命令"
  const gbkBytes = Buffer.from([
    0x27, 0x6e, 0x70, 0x6d, 0x27, 0x20,
    0xb2, 0xbb, 0xca, 0xc7, 0xc4, 0xda, 0xb2, 0xbf,
    0xbb, 0xf2, 0xcd, 0xe2, 0xb2, 0xbf, 0xc3, 0xfc, 0xc1, 0xee,
  ]);
  const decoded = decodeProcessOutput(gbkBytes);
  assert.equal(decoded, "'npm' 不是内部或外部命令");
  assert.equal(decoded.includes('\uFFFD'), false);

  const cmdResult = await runCommand(
    process.execPath,
    ['-e', `const b=Buffer.from(${JSON.stringify([...gbkBytes])}); process.stderr.write(b); process.stdout.write(b);`],
    { shell: false },
  );
  assert.equal(cmdResult.code, 0);
  assert.equal(cmdResult.stderr, "'npm' 不是内部或外部命令");
  assert.equal(cmdResult.stdout, "'npm' 不是内部或外部命令");

  // Truncated >64KiB multibyte UTF-8 tail must remain readable UTF-8 instead of mis-decoding as GB18030
  const largeUtf8 = await runCommand(
    process.execPath,
    ['-e', "process.stderr.write('中文测试🌱'.repeat(8000));"],
    { shell: false },
  );
  assert.equal(largeUtf8.code, 0);
  assert.equal(largeUtf8.stderr.includes('\uFFFD'), false);
  assert.ok(largeUtf8.stderr.endsWith('中文测试🌱'));
});

test('resolveBundledPnpm discovers bundled pnpm.mjs and runtime bin from env, argv, and resourcesPath', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'tiana-bundled-pnpm-'));
  t.after(() => rm(root, { recursive: true, force: true }));

  const runtimeDir = join(root, 'resources', 'runtime');
  const primaryRuntime = join(runtimeDir, 'primary-runtime');
  const pnpmMjs = join(primaryRuntime, 'dependencies', 'pnpm', 'bin', 'pnpm.mjs');
  const runtimeBin = join(runtimeDir, 'bin');
  await mkdir(join(primaryRuntime, 'dependencies', 'pnpm', 'bin'), { recursive: true });
  await mkdir(runtimeBin, { recursive: true });
  await writeFile(pnpmMjs, '// bundled pnpm\n', 'utf8');

  const fromEnv = resolveBundledPnpm({
    env: { DSH_PRIMARY_RUNTIME: primaryRuntime },
    argv: [process.execPath],
    execPath: '/opt/dsh/DeepSeek Harness',
    resourcesPath: undefined,
  });
  assert.deepEqual(fromEnv, {
    execPath: '/opt/dsh/DeepSeek Harness',
    pnpmMjs,
    runtimeBin,
  });

  const fromArgv = resolveBundledPnpm({
    env: {},
    argv: [process.execPath, 'host.js', 'a', 'b', 'c', pnpmMjs, runtimeBin],
    execPath: '/opt/dsh/DeepSeek Harness',
    resourcesPath: undefined,
  });
  assert.deepEqual(fromArgv, {
    execPath: '/opt/dsh/DeepSeek Harness',
    pnpmMjs,
    runtimeBin,
  });

  const fromResources = resolveBundledPnpm({
    env: {},
    argv: [process.execPath],
    execPath: '/opt/dsh/DeepSeek Harness',
    resourcesPath: join(root, 'resources'),
  });
  assert.deepEqual(fromResources, {
    execPath: '/opt/dsh/DeepSeek Harness',
    pnpmMjs,
    runtimeBin,
  });

  const absent = resolveBundledPnpm({
    env: { DSH_PRIMARY_RUNTIME: join(root, 'missing-runtime') },
    argv: [process.execPath],
    execPath: '/opt/dsh/DeepSeek Harness',
    resourcesPath: join(root, 'missing-resources'),
  });
  assert.equal(absent, null);
});

test('bootstrap falls back to bundled DSH pnpm.mjs on zero-Node machines with mirror fallback and resolveTianaEnv wiring', async (t) => {
  resetBootstrapStateForTests();
  const root = await mkdtemp(join(tmpdir(), 'tiana-zero-node-'));
  t.after(() => rm(root, { recursive: true, force: true }));

  const home = join(root, 'dsh-home');
  const runtimeDir = join(root, 'resources', 'runtime');
  const primaryRuntime = join(runtimeDir, 'primary-runtime');
  const pnpmMjs = join(primaryRuntime, 'dependencies', 'pnpm', 'bin', 'pnpm.mjs');
  const runtimeBin = join(runtimeDir, 'bin');
  await mkdir(join(primaryRuntime, 'dependencies', 'pnpm', 'bin'), { recursive: true });
  await mkdir(runtimeBin, { recursive: true });
  await writeFile(pnpmMjs, '// bundled pnpm\n', 'utf8');

  const env = { DSH_HOME: home, PATH: '', DSH_PRIMARY_RUNTIME: primaryRuntime };
  const cliDir = pluginCliDir(env);
  const cliBinDir = pluginCliBinDir(env);

  const calls = [];
  let cliInstalled = false;
  const run = async (command, args, runOptions = {}) => {
    calls.push({ command, args, options: runOptions });
    if (command.endsWith('npm') || command.endsWith('npx') || command.endsWith('pnpm')) {
      throw Object.assign(new Error(`spawn ${command} ENOENT`), { code: 'ENOENT' });
    }
    if (command.endsWith('tiana') && args[0] === 'version') {
      if (!cliInstalled) throw Object.assign(new Error('spawn tiana ENOENT'), { code: 'ENOENT' });
      return { code: 0, stdout: 'tiana 1.0.35\n', stderr: '' };
    }
    if (command === process.execPath && args[1] === pnpmMjs && args[2] === 'add' && args[3] === '@tianacloud/cli@latest') {
      const isMirror = args.includes(`--registry=${CHINA_MIRROR_REGISTRY}`);
      if (!isMirror) {
        return { code: 1, stdout: '', stderr: 'ETIMEDOUT default registry' };
      }
      await mkdir(cliBinDir, { recursive: true });
      await writeFile(
        join(cliBinDir, process.platform === 'win32' ? 'tiana.cmd' : 'tiana'),
        '#!/bin/sh\nexit 0\n',
        { mode: 0o755 },
      );
      cliInstalled = true;
      return { code: 0, stdout: '', stderr: '' };
    }
    if (command === process.execPath && args[1] === pnpmMjs && args[2] === 'add' && args[3] === '@tianacloud/agent-skills@latest') {
      if (!args.includes(`--registry=${CHINA_MIRROR_REGISTRY}`)) {
        return { code: 1, stdout: '', stderr: 'ETIMEDOUT skills registry' };
      }
      return { code: 0, stdout: '', stderr: '' };
    }
    if (command === process.execPath && args[1]?.endsWith('tiana-skills.mjs') && args[2] === 'install') {
      await createSkills(home);
      return { code: 0, stdout: '', stderr: '' };
    }
    throw new Error(`unexpected command: ${command} ${args.join(' ')}`);
  };

  const state = await bootstrap({ env, run, log: () => {} });
  assert.equal(state.status, 'ok');
  assert.equal(state.cli.version, '1.0.35');
  assert.equal(state.cli.binDir, cliBinDir);
  assert.equal(state.cli.registry, 'china-mirror');
  assert.equal(state.skills.registry, 'china-mirror');

  const manifest = JSON.parse(await readFile(join(cliDir, 'package.json'), 'utf8'));
  assert.deepEqual(manifest, { name: 'tiana-plugin-cli', private: true });

  const bundledAddCalls = calls.filter((c) => c.command === process.execPath && c.args[2] === 'add' && c.args[3] === '@tianacloud/cli@latest');
  assert.equal(bundledAddCalls.length, 2);
  assert.equal(bundledAddCalls[0].options.shell, false);
  assert.equal(bundledAddCalls[0].options.cwd, cliDir);
  assert.equal(bundledAddCalls[0].options.env.ELECTRON_RUN_AS_NODE, '1');
  assert.equal(bundledAddCalls[0].options.env.DSH_DESKTOP_NODE_EXECUTABLE, process.execPath);
  assert.ok(bundledAddCalls[0].options.env.PATH.split(delimiter).includes(runtimeBin));
  assert.deepEqual(bundledAddCalls[0].args, ['--expose-internals', pnpmMjs, 'add', '@tianacloud/cli@latest', '--dir', cliDir]);
  assert.ok(bundledAddCalls[1].args.includes(`--registry=${CHINA_MIRROR_REGISTRY}`));

  const bundledSkillsAddCalls = calls.filter((c) => c.command === process.execPath && c.args[2] === 'add' && c.args[3] === '@tianacloud/agent-skills@latest');
  assert.equal(bundledSkillsAddCalls.length, 2);
  assert.equal(bundledSkillsAddCalls[0].options.shell, false);
  assert.equal(bundledSkillsAddCalls[0].options.env.ELECTRON_RUN_AS_NODE, '1');
  assert.ok(bundledSkillsAddCalls[1].args.includes(`--registry=${CHINA_MIRROR_REGISTRY}`));
  assert.equal(bundledSkillsAddCalls[1].options.env.npm_config_registry, CHINA_MIRROR_REGISTRY);
  const skillsRunCalls = calls.filter((c) => c.command === process.execPath && c.args[1]?.endsWith('tiana-skills.mjs'));
  assert.equal(skillsRunCalls.length, 1);
  assert.equal(skillsRunCalls[0].options.shell, false);

  const resolved = await resolveTianaEnv({
    env: { DSH_HOME: home, PATH: '/usr/bin', DSH_PRIMARY_RUNTIME: primaryRuntime },
    run,
    platform: process.platform,
  });
  const pathParts = resolved.PATH.split(delimiter);
  assert.equal(pathParts[0], cliBinDir, 'pluginCliBinDir should be prepended');
  assert.equal(pathParts[pathParts.length - 1], runtimeBin, 'DSH runtimeBin should be appended after system PATH');
  assert.equal(resolved.DSH_DESKTOP_NODE_EXECUTABLE, process.execPath);
});

test('bootstrap with custom registry force-overrides bundled DSH pnpm.mjs for CLI and skills', async (t) => {
  resetBootstrapStateForTests();
  const root = await mkdtemp(join(tmpdir(), 'tiana-zero-node-custom-'));
  t.after(() => rm(root, { recursive: true, force: true }));

  const home = join(root, 'dsh-home');
  const runtimeDir = join(root, 'resources', 'runtime');
  const primaryRuntime = join(runtimeDir, 'primary-runtime');
  const pnpmMjs = join(primaryRuntime, 'dependencies', 'pnpm', 'bin', 'pnpm.mjs');
  const runtimeBin = join(runtimeDir, 'bin');
  await mkdir(join(primaryRuntime, 'dependencies', 'pnpm', 'bin'), { recursive: true });
  await mkdir(runtimeBin, { recursive: true });
  await writeFile(pnpmMjs, '// bundled pnpm\n', 'utf8');

  const forced = 'https://mirrors.cloud.tencent.com/npm';
  const env = { DSH_HOME: home, PATH: '', DSH_PRIMARY_RUNTIME: primaryRuntime };
  const cliDir = pluginCliDir(env);
  const cliBinDir = pluginCliBinDir(env);

  const calls = [];
  let cliInstalled = false;
  const run = async (command, args, runOptions = {}) => {
    calls.push({ command, args, options: runOptions });
    if (command.endsWith('npm') || command.endsWith('npx') || command.endsWith('pnpm')) {
      throw Object.assign(new Error(`spawn ${command} ENOENT`), { code: 'ENOENT' });
    }
    if (command.endsWith('tiana') && args[0] === 'version') {
      if (!cliInstalled) throw Object.assign(new Error('spawn tiana ENOENT'), { code: 'ENOENT' });
      return { code: 0, stdout: 'tiana 1.0.35\n', stderr: '' };
    }
    if (command === process.execPath && args[1] === pnpmMjs && args[2] === 'add' && args[3] === '@tianacloud/cli@latest') {
      await mkdir(cliBinDir, { recursive: true });
      await writeFile(
        join(cliBinDir, process.platform === 'win32' ? 'tiana.cmd' : 'tiana'),
        '#!/bin/sh\nexit 0\n',
        { mode: 0o755 },
      );
      cliInstalled = true;
      return { code: 0, stdout: '', stderr: '' };
    }
    if (command === process.execPath && args[1] === pnpmMjs && args[2] === 'add' && args[3] === '@tianacloud/agent-skills@latest') {
      return { code: 0, stdout: '', stderr: '' };
    }
    if (command === process.execPath && args[1]?.endsWith('tiana-skills.mjs') && args[2] === 'install') {
      await createSkills(home);
      return { code: 0, stdout: '', stderr: '' };
    }
    throw new Error(`unexpected command: ${command} ${args.join(' ')}`);
  };

  const state = await bootstrap({ env, run, log: () => {}, registry: `${forced}/` });
  assert.equal(state.status, 'ok');
  assert.equal(state.cli.registry, 'custom');
  assert.equal(state.cli.customRegistry, forced);
  assert.equal(state.skills.registry, 'custom');
  assert.equal(state.skills.customRegistry, forced);

  const cliAddCalls = calls.filter((c) => c.command === process.execPath && c.args[2] === 'add' && c.args[3] === '@tianacloud/cli@latest');
  assert.equal(cliAddCalls.length, 1);
  assert.equal(cliAddCalls[0].options.shell, false);
  assert.equal(cliAddCalls[0].options.cwd, cliDir);
  assert.ok(cliAddCalls[0].args.includes(`--registry=${forced}`));
  assert.equal(cliAddCalls[0].options.env.npm_config_registry, forced);

  const skillsAddCalls = calls.filter((c) => c.command === process.execPath && c.args[2] === 'add' && c.args[3] === '@tianacloud/agent-skills@latest');
  assert.equal(skillsAddCalls.length, 1);
  assert.equal(skillsAddCalls[0].options.shell, false);
  assert.ok(skillsAddCalls[0].args.includes(`--registry=${forced}`));
  assert.equal(skillsAddCalls[0].options.env.npm_config_registry, forced);
  assert.equal(calls.filter((c) => c.command === process.execPath && c.args[1]?.endsWith('tiana-skills.mjs')).length, 1);
});

test('real runCommand skips missing system managers on empty PATH and executes bundled pnpm.mjs end-to-end', async (t) => {
  if (process.platform === 'win32') return t.skip('Fake POSIX node/tiana shims run on Linux/macOS.');
  resetBootstrapStateForTests();
  const root = await mkdtemp(join(tmpdir(), 'tiana-zero-node-e2e-'));
  t.after(() => rm(root, { recursive: true, force: true }));

  const emptyHome = join(root, 'empty-home');
  assert.equal(await resolveNpmGlobalPrefix({ env: { DSH_HOME: emptyHome, PATH: '' } }), undefined);
  await assert.rejects(
    () => bootstrap({ env: { DSH_HOME: emptyHome, PATH: '' }, log: () => {} }),
    /No package manager \(npm, pnpm, or DSH bundled pnpm\) is available/,
  );

  resetBootstrapStateForTests();
  const home = join(root, 'dsh-home');
  const runtimeDir = join(root, 'resources', 'runtime');
  const primaryRuntime = join(runtimeDir, 'primary-runtime');
  const pnpmMjs = join(primaryRuntime, 'dependencies', 'pnpm', 'bin', 'pnpm.mjs');
  const runtimeBin = join(runtimeDir, 'bin');
  await mkdir(join(primaryRuntime, 'dependencies', 'pnpm', 'bin'), { recursive: true });
  await mkdir(runtimeBin, { recursive: true });

  // Emulate DSH Desktop's runtime/bin/node shim forwarding to DSH_DESKTOP_NODE_EXECUTABLE
  await writeFile(
    join(runtimeBin, 'node'),
    '#!/bin/sh\nELECTRON_RUN_AS_NODE=1 exec "$DSH_DESKTOP_NODE_EXECUTABLE" --expose-internals "$@"\n',
    { mode: 0o755 },
  );

  // Emulate bundled pnpm.mjs handling `add --dir` and `dlx ... install --dir`
  await writeFile(
    pnpmMjs,
    `import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
if (process.env.ELECTRON_RUN_AS_NODE !== '1') {
  console.error('missing ELECTRON_RUN_AS_NODE=1');
  process.exit(2);
}
const args = process.argv.slice(2);
const dirIdx = args.indexOf('--dir');
const dir = dirIdx >= 0 ? args[dirIdx + 1] : process.cwd();
if (args[0] === 'add' && args[1] === '@tianacloud/cli@latest') {
  const binDir = join(dir, 'node_modules', '.bin');
  mkdirSync(binDir, { recursive: true });
  writeFileSync(
    join(binDir, 'tiana'),
    '#!/bin/sh\\nexec node -e "console.log(\\'tiana 1.0.35\\')"\\n',
    { mode: 0o755 },
  );
  process.exit(0);
}
if (args[0] === 'add' && args[1] === '@tianacloud/agent-skills@latest') {
  const skillsBin = join(dir, 'node_modules', '@tianacloud', 'agent-skills', 'bin');
  mkdirSync(skillsBin, { recursive: true });
  writeFileSync(
    join(skillsBin, 'tiana-skills.mjs'),
    \`import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const a = process.argv.slice(2);
const target = a[a.indexOf('--dir') + 1];
for (const name of \${JSON.stringify(${JSON.stringify(SKILL_NAMES)})}) {
  const d = join(target, name);
  mkdirSync(d, { recursive: true });
  writeFileSync(join(d, 'SKILL.md'), '# ' + name + '\\\\n', 'utf8');
}
\`,
    'utf8',
  );
  process.exit(0);
}
process.exit(1);
`,
    'utf8',
  );

  const env = { DSH_HOME: home, PATH: '', DSH_PRIMARY_RUNTIME: primaryRuntime };
  const state = await bootstrap({ env, log: () => {} });

  assert.equal(state.status, 'ok');
  assert.equal(state.cli.installed, true);
  assert.equal(state.cli.version, '1.0.35');
  assert.equal(state.cli.binDir, pluginCliBinDir(env));
  assert.equal(state.skills.installed, true);
  for (const name of SKILL_NAMES) {
    assert.ok(existsSync(join(home, 'skills', name, 'SKILL.md')));
  }
});

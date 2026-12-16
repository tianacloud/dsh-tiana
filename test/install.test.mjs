import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { test } from 'node:test';

import {
  bootstrap,
  CHINA_MIRROR_REGISTRY,
  getBootstrapSnapshot,
  isTianaOnPath,
  npmGlobalBinDir,
  resetBootstrapStateForTests,
  resolveNpmGlobalPrefix,
  resolveTianaEnv,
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

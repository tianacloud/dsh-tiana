/**
 * Latest-toolchain bootstrap for the Tiana plugin.
 *
 * Installing this bundle should leave the machine ready to use Tiana:
 * - the `tiana` CLI is installed or updated to npm latest;
 * - the official Tiana agent skills are installed into the DSH-owned skill root
 *   (`$DSH_HOME/skills`), never the shared `~/.agents/skills`.
 *
 * Existing CLI and official skills are refreshed as well. The bootstrap runs
 * from the Host plugin's `apply()` and can also be invoked manually through
 * `scripts/bootstrap.mjs`. State is written under `$DSH_HOME/tiana-plugin/`.
 */
import { spawn } from 'node:child_process';
import { accessSync, constants as fsConstants, statSync } from 'node:fs';
import { access, mkdir, rename, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { StringDecoder } from 'node:string_decoder';
import { dirname, isAbsolute, join } from 'node:path';

const CLI_PACKAGE = '@tianacloud/cli@latest';
const SKILLS_PACKAGE = '@tianacloud/agent-skills@latest';
export const CHINA_MIRROR_REGISTRY = 'https://registry.npmmirror.com';
const MAX_REGISTRY_URL_LENGTH = 256;
const REGISTRY_FORBIDDEN_CHARS = /[&|<>^%!"'`$;()\\\r\n\t\s]/;
const MAX_OUTPUT = 64 * 1024;
const DEFAULT_TIMEOUT_MS = 5 * 60 * 1000;
const INSTALL_ATTEMPT_TIMEOUT_MS = 90 * 1000;
const NPM_PREFIX_TIMEOUT_MS = 10 * 1000;
const CLI_CHECK_TIMEOUT_MS = 15 * 1000;

/** Tiana CLI versions below this floor are upgraded during bootstrap. */
export const MIN_CLI_VERSION = [1, 0, 30];

/** Skills supplied by the official Tiana agent-skills package. */
export const SKILL_NAMES = [
  'tiana',
  'tiana-function',
  'tiana-git',
  'tiana-sqlite',
  'tiana-web',
];

function createInitialSnapshot() {
  return {
    phase: 'idle',
    blocking: false,
    ready: false,
    startedAt: null,
    finishedAt: null,
    cliVersion: null,
    cliBinDir: null,
    registry: null,
    customRegistry: null,
    error: null,
    steps: [
      { id: 'check_cli', status: 'pending', detail: null },
      { id: 'install_cli', status: 'pending', detail: null },
      { id: 'install_skills', status: 'pending', detail: null },
    ],
  };
}

let running;
let currentSnapshot = createInitialSnapshot();
let lastBootstrapHome = null;
let cliReadyDeferred = null;
let cachedNpmPrefix = null;

/**
 * Return a deep-cloned snapshot of the current bootstrap state.
 */
export function getBootstrapSnapshot() {
  return {
    ...currentSnapshot,
    steps: currentSnapshot.steps.map((step) => ({ ...step })),
  };
}

/**
 * Reset module-scoped bootstrap and prefix caches (for isolated unit tests).
 */
export function resetBootstrapStateForTests() {
  running = undefined;
  currentSnapshot = createInitialSnapshot();
  lastBootstrapHome = null;
  cliReadyDeferred = null;
  cachedNpmPrefix = null;
}

/**
 * Wait until an in-flight bootstrap finishes installing the CLI.
 * Never rejects due to bootstrap failure so callers can execute and surface real errors.
 */
export async function waitForCliReady({ signal } = {}) {
  if (running === undefined || cliReadyDeferred === null) return;
  if (signal?.aborted) throw abortError();
  if (!signal) {
    await cliReadyDeferred.promise;
    return;
  }
  await new Promise((resolve, reject) => {
    const onAbort = () => reject(abortError());
    signal.addEventListener('abort', onAbort, { once: true });
    cliReadyDeferred.promise.then(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    });
  });
}

/**
 * Resolve the DSH home that owns the private skill root.
 * @param {NodeJS.ProcessEnv} env - environment to read.
 * @returns {string} absolute DSH home path.
 */
export function dshHome(env = process.env) {
  const configured = env.DSH_HOME?.trim();
  return configured && configured.length > 0 ? configured : join(homedir(), '.dsh');
}

/**
 * The DSH-only user skill root. This is `user-dsh` in `dsh-skill-filesystem`,
 * not the shared `~/.agents/skills` (`user-agents`).
 * @param {NodeJS.ProcessEnv} env - environment to read.
 * @returns {string} absolute skill directory.
 */
export function skillsDirectory(env = process.env) {
  return join(dshHome(env), 'skills');
}

/**
 * Diagnostic state file for the last bootstrap attempt.
 * @param {NodeJS.ProcessEnv} env - environment to read.
 * @returns {string} absolute state file path.
 */
export function statePath(env = process.env) {
  return join(dshHome(env), 'tiana-plugin', 'install-state.json');
}

/**
 * Plugin-local directory used when installing the Tiana CLI via DSH's bundled pnpm.
 * @param {NodeJS.ProcessEnv} env - environment to read.
 * @returns {string} absolute CLI package directory.
 */
export function pluginCliDir(env = process.env) {
  return join(dshHome(env), 'tiana-plugin', 'cli');
}

/**
 * Binary directory inside the plugin-local CLI installation.
 * @param {NodeJS.ProcessEnv} env - environment to read.
 * @returns {string} absolute `.bin` directory.
 */
export function pluginCliBinDir(env = process.env) {
  return join(pluginCliDir(env), 'node_modules', '.bin');
}

/**
 * Discover DSH Desktop's bundled Node executable + `pnpm.mjs` runtime, if present.
 * @param {object} [options]
 * @param {NodeJS.ProcessEnv} [options.env]
 * @param {readonly string[]} [options.argv]
 * @param {string} [options.execPath]
 * @param {string} [options.resourcesPath]
 * @returns {{ execPath: string, pnpmMjs: string, runtimeBin: string | null } | null}
 */
export function resolveBundledPnpm({
  env = process.env,
  argv = process.argv,
  execPath = process.execPath,
  resourcesPath = process.resourcesPath,
} = {}) {
  if (typeof execPath !== 'string' || execPath.trim().length === 0) return null;
  const primaryRuntime = getEnvCaseInsensitive(env, 'DSH_PRIMARY_RUNTIME');
  const trimmedPrimary = typeof primaryRuntime === 'string' ? primaryRuntime.trim() : '';

  const pnpmCandidates = [];
  if (trimmedPrimary.length > 0) {
    pnpmCandidates.push(join(trimmedPrimary, 'dependencies', 'pnpm', 'bin', 'pnpm.mjs'));
  }
  let argvPnpmIndex = -1;
  if (Array.isArray(argv)) {
    for (let index = 0; index < argv.length; index += 1) {
      const entry = argv[index];
      if (typeof entry === 'string' && isAbsolute(entry) && /(?:^|[\\/])pnpm\.mjs$/i.test(entry)) {
        if (argvPnpmIndex === -1) argvPnpmIndex = index;
        pnpmCandidates.push(entry);
      }
    }
  }
  if (typeof resourcesPath === 'string' && resourcesPath.trim().length > 0) {
    pnpmCandidates.push(join(resourcesPath.trim(), 'runtime', 'primary-runtime', 'dependencies', 'pnpm', 'bin', 'pnpm.mjs'));
  }

  const pnpmMjs = pnpmCandidates.find((candidate) => isExistingFile(candidate));
  if (pnpmMjs === undefined) return null;

  const runtimeBinCandidates = [];
  if (trimmedPrimary.length > 0) {
    runtimeBinCandidates.push(join(trimmedPrimary, '..', 'bin'));
  }
  const pnpmRoot = dirname(dirname(dirname(dirname(pnpmMjs))));
  runtimeBinCandidates.push(join(dirname(pnpmRoot), 'bin'));
  runtimeBinCandidates.push(join(pnpmRoot, 'bin'));
  if (Array.isArray(argv)) {
    const matchedIndex = argv.indexOf(pnpmMjs);
    const idx = matchedIndex !== -1 ? matchedIndex : argvPnpmIndex;
    if (idx !== -1 && typeof argv[idx + 1] === 'string' && argv[idx + 1].trim().length > 0) {
      runtimeBinCandidates.push(argv[idx + 1]);
    }
  }

  const runtimeBin = runtimeBinCandidates.find((candidate) => isExistingDir(candidate)) ?? null;
  return { execPath, pnpmMjs, runtimeBin };
}

/**
 * Decode child process bytes as UTF-8, falling back to GB18030/CP936 for Chinese Windows cmd.exe output.
 * @param {Buffer} buffer - raw process output bytes.
 * @returns {string} decoded text.
 */
export function decodeProcessOutput(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) return '';
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
  } catch {
    try {
      return new TextDecoder('gb18030').decode(buffer);
    } catch {
      return buffer.toString('utf8');
    }
  }
}

/**
 * Run one command and collect a bounded output tail.
 * @param {string} command - executable name or absolute path.
 * @param {readonly string[]} args - argv without the executable.
 * @param {object} [options] - run options.
 * @param {string} [options.cwd] - working directory.
 * @param {NodeJS.ProcessEnv} [options.env] - child environment.
 * @param {number} [options.timeoutMs] - hard timeout.
 * @param {AbortSignal} [options.signal] - cancellation.
 * @param {boolean} [options.killProcessGroup] - terminate build descendants together on POSIX.
 * @param {number} [options.stdoutLimit] - capture complete stdout up to this character limit, failing on overflow.
 * @param {boolean} [options.shell] - override shell execution (defaults to true on Windows).
 * @returns {Promise<{code: number|null, signal: string|null, stdout: string, stderr: string, command: string, args: readonly string[]}>}
 */
export function runCommand(command, args, options = {}) {
  const {
    cwd = homedir(),
    env = process.env,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal,
    stdoutLimit,
    killProcessGroup = false,
    shell = process.platform === 'win32',
  } = options;

  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortError());
      return;
    }

    let child;
    try {
      child = spawn(command, args, {
        cwd,
        env,
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true,
        detached: killProcessGroup && process.platform !== 'win32',
        shell,
      });
    } catch (error) {
      reject(error);
      return;
    }

    let stdout = '';
    const stdoutDecoder = stdoutLimit !== undefined ? new StringDecoder('utf8') : null;
    const stdoutCollector = stdoutLimit === undefined ? createTailCollector(MAX_OUTPUT) : null;
    const stderrCollector = createTailCollector(MAX_OUTPUT);
    let settled = false;
    let timeout;
    let killTimer;

    const cleanup = () => {
      clearTimeout(timeout);
      clearTimeout(killTimer);
      signal?.removeEventListener('abort', onAbort);
    };
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      callback(value);
    };
    const stop = () => {
      if (child.exitCode !== null || child.signalCode !== null) return;
      const kill = (sig) => {
        try {
          if (killProcessGroup && process.platform !== 'win32') process.kill(-child.pid, sig);
          else child.kill(sig);
        } catch { /* Process already exited. */ }
      };
      kill('SIGTERM');
      killTimer = setTimeout(() => kill('SIGKILL'), 5000);
    };
    const onAbort = () => {
      stop();
      finish(reject, abortError());
    };

    signal?.addEventListener('abort', onAbort, { once: true });
    timeout = setTimeout(() => {
      stop();
      finish(reject, Object.assign(new Error(`${command} timed out after ${timeoutMs}ms`), {
        code: 'ETIMEDOUT',
        command,
        args,
      }));
    }, timeoutMs);

    const collectStdoutText = (text) => {
      if (settled) return;
      stdout += text;
      if (stdout.length > stdoutLimit) {
        stop();
        finish(reject, Object.assign(new Error('Tiana CLI JSON output exceeded its size limit.'), { code: 'CLI_OUTPUT_TOO_LARGE' }));
      }
    };
    child.stdout?.on('data', (chunk) => {
      if (stdoutDecoder !== null) collectStdoutText(stdoutDecoder.write(chunk));
      else appendTailChunk(stdoutCollector, chunk);
    });
    child.stderr?.on('data', (chunk) => {
      appendTailChunk(stderrCollector, chunk);
    });
    child.on('error', (error) => {
      finish(reject, Object.assign(error, { command, args }));
    });
    child.on('close', (code, signalName) => {
      if (stdoutDecoder !== null) {
        collectStdoutText(stdoutDecoder.end());
      } else {
        stdout = decodeTailCollector(stdoutCollector);
      }
      const stderr = decodeTailCollector(stderrCollector);
      finish(resolve, { code, signal: signalName, stdout, stderr, command, args });
    });
  });
}

/**
 * Resolve npm's configured global installation prefix via `npm prefix -g`.
 */
export async function resolveNpmGlobalPrefix({
  env = process.env,
  run = runCommand,
  signal,
  forceRefresh = false,
} = {}) {
  const useCache = run === runCommand;
  const cacheKey = `${getEnvCaseInsensitive(env, 'npm_config_prefix') ?? ''}|${getPathValue(env)}`;
  if (useCache && !forceRefresh && cachedNpmPrefix !== null && cachedNpmPrefix.key === cacheKey) {
    return cachedNpmPrefix.prefix;
  }
  if (useCache && !isCommandOnPath(commandName('npm'), env)) {
    cachedNpmPrefix = { key: cacheKey, prefix: undefined };
    return undefined;
  }
  try {
    const result = await run(commandName('npm'), ['prefix', '-g'], {
      env,
      timeoutMs: NPM_PREFIX_TIMEOUT_MS,
      signal,
    });
    const prefix = result.code === 0 ? firstNonEmptyLine(result.stdout) || undefined : undefined;
    if (useCache) cachedNpmPrefix = { key: cacheKey, prefix };
    return prefix;
  } catch (error) {
    if (error?.code === 'ABORTED') throw error;
    if (useCache) cachedNpmPrefix = { key: cacheKey, prefix: undefined };
    return undefined;
  }
}

/**
 * Compute the directory containing global npm binaries for a given prefix.
 */
export function npmGlobalBinDir(prefix, platform = process.platform) {
  if (typeof prefix !== 'string') return undefined;
  const trimmed = prefix.trim();
  if (trimmed.length === 0) return undefined;
  return platform === 'win32' ? trimmed : join(trimmed, 'bin');
}

async function resolveTianaEnvWithPrefix({
  env = process.env,
  run = runCommand,
  signal,
  forceRefresh = false,
  platform = process.platform,
} = {}) {
  const baseEnv = { ...env, TIANA_FROM: 'dsh' };
  const prefix = await resolveNpmGlobalPrefix({ env: baseEnv, run, signal, forceRefresh });
  const candidates = [];
  const prefixBin = npmGlobalBinDir(prefix, platform);
  if (prefixBin) candidates.push(prefixBin);
  if (platform === 'win32') {
    const appData = getEnvCaseInsensitive(baseEnv, 'APPDATA');
    if (typeof appData === 'string' && appData.trim().length > 0) {
      candidates.push(join(appData.trim(), 'npm'));
    }
  }
  candidates.push(pluginCliBinDir(baseEnv));
  const existing = candidates.filter((dir) => isExistingDir(dir));
  let nextEnv = prependPathEntries(baseEnv, existing, platform);
  const bundled = resolveBundledPnpm({ env: baseEnv });
  if (bundled !== null) {
    if (bundled.runtimeBin) {
      nextEnv = appendPathEntries(nextEnv, [bundled.runtimeBin], platform);
    }
    const existingNodeExec = getEnvCaseInsensitive(nextEnv, 'DSH_DESKTOP_NODE_EXECUTABLE');
    if (typeof existingNodeExec !== 'string' || existingNodeExec.trim().length === 0) {
      nextEnv = setEnvCaseInsensitive(nextEnv, 'DSH_DESKTOP_NODE_EXECUTABLE', bundled.execPath);
    }
  }
  return { env: nextEnv, prefix };
}

/**
 * Build a child environment with `TIANA_FROM=dsh` and npm's global bin directory on PATH.
 */
export async function resolveTianaEnv(options = {}) {
  const { env } = await resolveTianaEnvWithPrefix(options);
  return env;
}

/**
 * Check whether the `tiana` executable is resolvable on PATH in the given environment.
 */
export function isTianaOnPath(env = process.env, platform = process.platform) {
  return findTianaExecutable(env, platform) !== undefined;
}

/**
 * Strictly validate and canonicalize an optional custom npm registry override.
 * @param {unknown} raw - user-supplied registry URL.
 * @returns {{ ok: true, registry: string | undefined } | { ok: false, error: string }}
 */
export function normalizeRegistryOverride(raw) {
  if (raw === undefined || raw === null) {
    return { ok: true, registry: undefined };
  }
  if (typeof raw !== 'string') {
    return { ok: false, error: 'Registry URL must be a string.' };
  }
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { ok: true, registry: undefined };
  }
  if (trimmed.length > MAX_REGISTRY_URL_LENGTH) {
    return { ok: false, error: `Registry URL must be at most ${MAX_REGISTRY_URL_LENGTH} characters.` };
  }
  if (REGISTRY_FORBIDDEN_CHARS.test(trimmed)) {
    return { ok: false, error: 'Registry URL contains invalid whitespace or shell characters.' };
  }
  if (trimmed.includes('?') || trimmed.includes('#')) {
    return { ok: false, error: 'Registry URL must not include query parameters or fragments.' };
  }
  let url;
  try {
    url = new URL(trimmed);
  } catch {
    return { ok: false, error: 'Registry URL must be a valid http:// or https:// URL.' };
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return { ok: false, error: 'Registry URL must use http:// or https://.' };
  }
  if (url.username !== '' || url.password !== '') {
    return { ok: false, error: 'Registry URL must not include credentials.' };
  }
  if (url.search !== '' || url.hash !== '') {
    return { ok: false, error: 'Registry URL must not include query parameters or fragments.' };
  }
  if (url.hostname.length === 0) {
    return { ok: false, error: 'Registry URL must include a hostname.' };
  }
  const cleanPath = url.pathname.replace(/\/+$/, '');
  const normalized = cleanPath ? `${url.origin}${cleanPath}` : url.origin;
  return { ok: true, registry: normalized };
}

/**
 * Install or refresh the CLI and DSH-only official skills to latest.
 * @param {object} [options] - bootstrap options.
 * @param {NodeJS.ProcessEnv} [options.env] - environment to read.
 * @param {(message: string) => void} [options.log] - progress sink.
 * @param {typeof runCommand} [options.run] - command runner, injectable for tests.
 * @param {AbortSignal} [options.signal] - cancellation.
 * @param {string} [options.registry] - optional forced npm registry URL override.
 * @returns {Promise<object>} the final state record.
 */
export async function bootstrap(options = {}) {
  const parsed = normalizeRegistryOverride(options.registry);
  if (!parsed.ok) {
    throw Object.assign(new Error(parsed.error), { code: 'INVALID_REGISTRY' });
  }
  if (running !== undefined) return running;
  running = runBootstrap({ ...options, registry: parsed.registry }).finally(() => {
    running = undefined;
  });
  return running;
}

function setStep(id, status, detail = null) {
  currentSnapshot.steps = currentSnapshot.steps.map((step) => (
    step.id === id ? { ...step, status, detail } : step
  ));
}

async function runBootstrap({ env = process.env, log = () => {}, run = runCommand, signal, registry } = {}) {
  const parsedRegistry = normalizeRegistryOverride(registry);
  if (!parsedRegistry.ok) {
    throw Object.assign(new Error(parsedRegistry.error), { code: 'INVALID_REGISTRY' });
  }
  const forcedRegistry = parsedRegistry.registry;
  const home = dshHome(env);
  const skillsDir = skillsDirectory(env);
  const startedAt = new Date().toISOString();
  const wasReady = currentSnapshot.ready === true && lastBootstrapHome === home;
  lastBootstrapHome = home;

  cliReadyDeferred = Promise.withResolvers();
  let cliReadyResolved = false;
  const resolveCliReady = () => {
    if (cliReadyResolved) return;
    cliReadyResolved = true;
    cliReadyDeferred?.resolve();
  };

  currentSnapshot = {
    phase: 'running',
    blocking: !wasReady,
    ready: wasReady,
    startedAt,
    finishedAt: null,
    cliVersion: wasReady ? currentSnapshot.cliVersion : null,
    cliBinDir: wasReady ? currentSnapshot.cliBinDir : null,
    registry: forcedRegistry ? 'custom' : null,
    customRegistry: forcedRegistry ?? null,
    error: null,
    steps: [
      { id: 'check_cli', status: 'running', detail: null },
      { id: 'install_cli', status: 'pending', detail: null },
      { id: 'install_skills', status: 'pending', detail: null },
    ],
  };

  const state = {
    status: 'running',
    startedAt,
    dshHome: home,
    skillsDir,
    ...(forcedRegistry ? { customRegistry: forcedRegistry } : {}),
    cli: {},
    skills: { names: SKILL_NAMES },
  };
  await writeState(env, state);

  try {
    throwIfAborted(signal);

    let { env: tianaEnv, prefix: initialPrefix } = await resolveTianaEnvWithPrefix({ env, run, signal });
    const initialBinDir = findTianaBinDir(tianaEnv) ?? npmGlobalBinDir(initialPrefix) ?? null;
    if (initialBinDir) currentSnapshot.cliBinDir = initialBinDir;

    const before = await readCliVersion(tianaEnv, run, signal);
    const hasSkills = await skillsPresent(skillsDir);
    setStep('check_cli', 'done', before ? before.join('.') : 'missing');

    if (before !== undefined && versionAtLeast(before, MIN_CLI_VERSION) && hasSkills) {
      currentSnapshot.ready = true;
      currentSnapshot.blocking = false;
      currentSnapshot.cliVersion = before.join('.');
      resolveCliReady();
    } else {
      currentSnapshot.ready = false;
      currentSnapshot.blocking = true;
    }

    throwIfAborted(signal);
    setStep('install_cli', 'running', forcedRegistry ? `custom:${forcedRegistry}` : null);
    log('Installing or updating the Tiana CLI to npm latest');
    const cliInstall = await installCli(env, run, log, signal, () => {
      setStep('install_cli', 'running', 'china-mirror');
      currentSnapshot.registry = 'china-mirror';
    }, initialPrefix, forcedRegistry);
    if (cliInstall.registry) currentSnapshot.registry = cliInstall.registry;

    const refreshed = await resolveTianaEnvWithPrefix({ env, run, signal, forceRefresh: true });
    tianaEnv = refreshed.env;
    const resolvedBinDir = findTianaBinDir(tianaEnv) ?? npmGlobalBinDir(refreshed.prefix) ?? currentSnapshot.cliBinDir;
    currentSnapshot.cliBinDir = resolvedBinDir;

    state.cli.installed = before === undefined;
    state.cli.upgraded = before !== undefined;
    state.cli.binDir = resolvedBinDir;
    state.cli.registry = cliInstall.registry;
    if (cliInstall.customRegistry) state.cli.customRegistry = cliInstall.customRegistry;

    const after = await readCliVersion(tianaEnv, run, signal);
    if (after === undefined) {
      throw new Error('Tiana CLI is still unavailable after installation');
    }
    if (!versionAtLeast(after, MIN_CLI_VERSION)) {
      throw new Error(`Tiana CLI ${after.join('.')} is below the required ${MIN_CLI_VERSION.join('.')}`);
    }
    state.cli.version = after.join('.');
    currentSnapshot.cliVersion = state.cli.version;
    setStep('install_cli', 'done', state.cli.version);
    resolveCliReady();

    throwIfAborted(signal);
    setStep('install_skills', 'running', forcedRegistry ? `custom:${forcedRegistry}` : null);
    log(`Installing or updating Tiana skills to npm latest in ${skillsDir}`);
    const skillsInstall = await installSkills(tianaEnv, skillsDir, run, log, signal, () => {
      setStep('install_skills', 'running', 'china-mirror');
      currentSnapshot.registry = 'china-mirror';
    }, forcedRegistry);
    if (!currentSnapshot.registry && skillsInstall.registry) {
      currentSnapshot.registry = skillsInstall.registry;
    }
    if (!(await skillsPresent(skillsDir))) {
      throw new Error(`Tiana skills are incomplete under ${skillsDir}`);
    }
    state.skills.installed = true;
    state.skills.registry = skillsInstall.registry;
    if (skillsInstall.customRegistry) state.skills.customRegistry = skillsInstall.customRegistry;
    setStep('install_skills', 'done', null);

    const finishedAt = new Date().toISOString();
    currentSnapshot.phase = 'ready';
    currentSnapshot.ready = true;
    currentSnapshot.blocking = false;
    currentSnapshot.finishedAt = finishedAt;

    state.status = 'ok';
    state.finishedAt = finishedAt;
    state.steps = currentSnapshot.steps.map((step) => ({ ...step }));
    await writeState(env, state);
    log(`Tiana is ready: CLI ${state.cli.version}; skills in ${skillsDir}`);
    return state;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const finishedAt = new Date().toISOString();
    const activeStep = currentSnapshot.steps.find((step) => step.status === 'running');
    if (activeStep) {
      setStep(activeStep.id, 'error', message);
    }
    currentSnapshot.phase = 'error';
    currentSnapshot.error = message;
    currentSnapshot.finishedAt = finishedAt;
    currentSnapshot.blocking = !currentSnapshot.ready;

    state.status = 'error';
    state.finishedAt = finishedAt;
    state.error = message;
    state.steps = currentSnapshot.steps.map((step) => ({ ...step }));
    await writeState(env, state).catch(() => {});
    throw error;
  } finally {
    resolveCliReady();
  }
}

async function readCliVersion(env, run, signal) {
  try {
    const result = await run(commandName('tiana'), ['version'], {
      env: { ...env, TIANA_FROM: 'dsh' },
      timeoutMs: CLI_CHECK_TIMEOUT_MS,
      signal,
    });
    if (result.code !== 0) return undefined;
    return parseVersion(`${result.stdout}\n${result.stderr}`);
  } catch (error) {
    if (error?.code === 'ENOENT' || error?.code === 'ETIMEDOUT') return undefined;
    throw error;
  }
}

async function installCli(env, run, log, signal, onRegistryFallback, resolvedPrefix, forcedRegistry) {
  const npmPrefix = resolvedPrefix ?? await resolveNpmGlobalPrefix({ env, run, signal });
  const npmWritable = process.platform === 'win32'
    ? true
    : npmPrefix !== undefined ? isWritableDir(npmPrefix) : undefined;
  const pnpmHome = findPnpmHome(env);
  const pnpmWritable = pnpmHome !== undefined
    ? (process.platform === 'win32' ? true : isWritableDir(pnpmHome))
    : false;

  const npmManager = {
    command: commandName('npm'),
    localArgs: ['install', '-g', CLI_PACKAGE],
    mirrorArgs: ['install', '-g', CLI_PACKAGE, `--registry=${CHINA_MIRROR_REGISTRY}`],
    forcedArgs: (reg) => ['install', '-g', CLI_PACKAGE, `--registry=${reg}`],
    env,
  };
  const pnpmManager = pnpmHome !== undefined
    ? {
        command: commandName('pnpm'),
        localArgs: ['add', '-g', CLI_PACKAGE],
        mirrorArgs: ['add', '-g', CLI_PACKAGE, `--registry=${CHINA_MIRROR_REGISTRY}`],
        forcedArgs: (reg) => ['add', '-g', CLI_PACKAGE, `--registry=${reg}`],
        env: { ...env, PNPM_HOME: pnpmHome },
      }
    : null;

  const managers = [];
  if (npmWritable === false && pnpmManager !== null && pnpmWritable) {
    managers.push(pnpmManager, npmManager);
  } else {
    managers.push(npmManager);
    if (pnpmManager !== null && pnpmWritable) {
      managers.push(pnpmManager);
    }
  }

  const bundled = resolveBundledPnpm({ env });
  if (bundled !== null) {
    const cliDir = pluginCliDir(env);
    managers.push({
      command: bundled.execPath,
      isBundled: true,
      shell: false,
      cwd: cliDir,
      prepare: () => ensurePluginCliManifest(cliDir),
      localArgs: ['--expose-internals', bundled.pnpmMjs, 'add', CLI_PACKAGE, '--dir', cliDir],
      mirrorArgs: ['--expose-internals', bundled.pnpmMjs, 'add', CLI_PACKAGE, '--dir', cliDir, `--registry=${CHINA_MIRROR_REGISTRY}`],
      forcedArgs: (reg) => ['--expose-internals', bundled.pnpmMjs, 'add', CLI_PACKAGE, '--dir', cliDir, `--registry=${reg}`],
      env: buildBundledPnpmEnv(env, bundled),
    });
  }

  return runRegistryInstall(
    managers,
    run,
    log,
    signal,
    onRegistryFallback,
    'No package manager (npm, pnpm, or DSH bundled pnpm) is available to install the Tiana CLI. Please install Node.js and retry.',
    forcedRegistry,
  );
}

async function installSkills(env, skillsDir, run, log, signal, onRegistryFallback, forcedRegistry) {
  const pnpmDlxSubArgs = ['dlx', `--package=${SKILLS_PACKAGE}`, 'tiana-skills', 'install', '--dir', skillsDir];
  const managers = [
    {
      command: commandName('npx'),
      localArgs: ['--yes', SKILLS_PACKAGE, 'install', '--dir', skillsDir],
      mirrorArgs: ['--yes', `--registry=${CHINA_MIRROR_REGISTRY}`, SKILLS_PACKAGE, 'install', '--dir', skillsDir],
      forcedArgs: (reg) => ['--yes', `--registry=${reg}`, SKILLS_PACKAGE, 'install', '--dir', skillsDir],
      env,
    },
    {
      command: commandName('pnpm'),
      localArgs: pnpmDlxSubArgs,
      mirrorArgs: pnpmDlxSubArgs,
      forcedArgs: () => pnpmDlxSubArgs,
      env,
    },
  ];

  const bundled = resolveBundledPnpm({ env });
  if (bundled !== null) {
    const cliDir = pluginCliDir(env);
    const bundledEnv = buildBundledPnpmEnv(env, bundled);
    const skillsEntry = join(cliDir, 'node_modules', '@tianacloud', 'agent-skills', 'bin', 'tiana-skills.mjs');
    managers.push({
      command: bundled.execPath,
      isBundled: true,
      shell: false,
      cwd: cliDir,
      prepare: () => ensurePluginCliManifest(cliDir),
      localArgs: ['--expose-internals', bundled.pnpmMjs, 'add', SKILLS_PACKAGE, '--dir', cliDir],
      mirrorArgs: ['--expose-internals', bundled.pnpmMjs, 'add', SKILLS_PACKAGE, '--dir', cliDir, `--registry=${CHINA_MIRROR_REGISTRY}`],
      forcedArgs: (reg) => ['--expose-internals', bundled.pnpmMjs, 'add', SKILLS_PACKAGE, '--dir', cliDir, `--registry=${reg}`],
      env: bundledEnv,
      afterInstall: async () => {
        const result = await run(
          bundled.execPath,
          ['--expose-internals', skillsEntry, 'install', '--dir', skillsDir],
          { env: bundledEnv, cwd: cliDir, shell: false, timeoutMs: INSTALL_ATTEMPT_TIMEOUT_MS, signal },
        );
        if (result.code !== 0) {
          throw new Error(`tiana-skills exited with ${result.code}: ${lastOutput(result)}`);
        }
      },
    });
  }

  return runRegistryInstall(
    managers,
    run,
    log,
    signal,
    onRegistryFallback,
    'No package manager (npx, pnpm, or DSH bundled pnpm) is available to install the Tiana skills. Please install Node.js and retry.',
    forcedRegistry,
  );
}

function buildManagerRunOptions(manager, env, signal) {
  return {
    env,
    timeoutMs: INSTALL_ATTEMPT_TIMEOUT_MS,
    signal,
    ...(manager.shell !== undefined ? { shell: manager.shell } : {}),
    ...(manager.cwd !== undefined ? { cwd: manager.cwd } : {}),
  };
}

async function prepareManager(manager, run, log) {
  if (!manager.isBundled && run === runCommand && !isCommandOnPath(manager.command, manager.env)) {
    return { ready: false };
  }
  if (!manager.prepare) return { ready: true };
  try {
    await manager.prepare();
    return { ready: true };
  } catch (error) {
    if (error?.code === 'ABORTED') throw error;
    log(error instanceof Error ? error.message : String(error));
    return { ready: false, error };
  }
}

async function runRegistryInstall(
  managers,
  run,
  log,
  signal,
  onRegistryFallback,
  fallbackErrorMessage,
  forcedRegistry,
) {
  let lastError;
  if (forcedRegistry !== undefined) {
    for (const manager of managers) {
      throwIfAborted(signal);
      const prep = await prepareManager(manager, run, log);
      if (!prep.ready) {
        if (prep.error !== undefined) lastError = prep.error;
        continue;
      }
      const args = manager.forcedArgs(forcedRegistry);
      const forcedEnv = withRegistryTimeoutEnv(
        setEnvCaseInsensitive(manager.env, 'npm_config_registry', forcedRegistry),
      );
      try {
        log(`Running with custom registry: ${manager.command} ${args.join(' ')}`);
        const result = await run(manager.command, args, buildManagerRunOptions(manager, forcedEnv, signal));
        if (result.code === 0) {
          await manager.afterInstall?.();
          return { registry: 'custom', customRegistry: forcedRegistry };
        }
        lastError = new Error(`${manager.command} exited with ${result.code}: ${lastOutput(result)}`);
        log(lastError.message);
      } catch (error) {
        if (error?.code === 'ABORTED') throw error;
        lastError = error;
        if (error?.code !== 'ENOENT' && error?.code !== 'EACCES') {
          log(error instanceof Error ? error.message : String(error));
        }
      }
    }
    throw lastError ?? new Error(fallbackErrorMessage);
  }

  for (const manager of managers) {
    throwIfAborted(signal);
    const prep = await prepareManager(manager, run, log);
    if (!prep.ready) {
      if (prep.error !== undefined) lastError = prep.error;
      continue;
    }
    const localEnv = withRegistryTimeoutEnv(manager.env);
    let skipMirror = isChinaMirrorConfigured(manager.env);

    try {
      log(`Running ${manager.command} ${manager.localArgs.join(' ')}`);
      const result = await run(manager.command, manager.localArgs, buildManagerRunOptions(manager, localEnv, signal));
      if (result.code === 0) {
        await manager.afterInstall?.();
        return { registry: skipMirror ? 'china-mirror' : 'local' };
      }
      lastError = new Error(`${manager.command} exited with ${result.code}: ${lastOutput(result)}`);
      log(lastError.message);
    } catch (error) {
      if (error?.code === 'ABORTED') throw error;
      lastError = error;
      if (error?.code === 'ENOENT' || error?.code === 'EACCES') {
        skipMirror = true;
      } else {
        log(error instanceof Error ? error.message : String(error));
      }
    }

    if (skipMirror) continue;

    throwIfAborted(signal);
    onRegistryFallback?.(CHINA_MIRROR_REGISTRY);
    const mirrorEnv = withRegistryTimeoutEnv(
      setEnvCaseInsensitive(manager.env, 'npm_config_registry', CHINA_MIRROR_REGISTRY),
    );

    try {
      log(`Retrying with China mirror: ${manager.command} ${manager.mirrorArgs.join(' ')}`);
      const result = await run(manager.command, manager.mirrorArgs, buildManagerRunOptions(manager, mirrorEnv, signal));
      if (result.code === 0) {
        await manager.afterInstall?.();
        return { registry: 'china-mirror' };
      }
      lastError = new Error(`${manager.command} exited with ${result.code}: ${lastOutput(result)}`);
      log(lastError.message);
    } catch (error) {
      if (error?.code === 'ABORTED') throw error;
      lastError = error;
      log(error instanceof Error ? error.message : String(error));
    }
  }

  throw lastError ?? new Error(fallbackErrorMessage);
}

function buildBundledPnpmEnv(env, bundled, platform = process.platform) {
  let next = setEnvCaseInsensitive(env, 'ELECTRON_RUN_AS_NODE', '1');
  next = setEnvCaseInsensitive(next, 'DSH_DESKTOP_NODE_EXECUTABLE', bundled.execPath);
  if (bundled.runtimeBin) {
    next = appendPathEntries(next, [bundled.runtimeBin], platform);
  }
  return next;
}

async function ensurePluginCliManifest(cliDir) {
  await mkdir(cliDir, { recursive: true });
  const manifestPath = join(cliDir, 'package.json');
  if (!isExistingFile(manifestPath)) {
    await writeFile(
      manifestPath,
      `${JSON.stringify({ name: 'tiana-plugin-cli', private: true }, null, 2)}\n`,
      'utf8',
    );
  }
}

function withRegistryTimeoutEnv(env) {
  const next = { ...env };
  if (getEnvCaseInsensitive(next, 'npm_config_fetch_retries') === undefined) {
    next.npm_config_fetch_retries = '1';
  }
  if (getEnvCaseInsensitive(next, 'npm_config_fetch_timeout') === undefined) {
    next.npm_config_fetch_timeout = '15000';
  }
  return next;
}

function isChinaMirrorConfigured(env) {
  const configured = getEnvCaseInsensitive(env, 'npm_config_registry');
  if (typeof configured !== 'string' || configured.trim().length === 0) return false;
  return normalizeRegistryUrl(configured) === normalizeRegistryUrl(CHINA_MIRROR_REGISTRY);
}

function normalizeRegistryUrl(value) {
  return value.trim().replace(/\/+$/, '').toLowerCase();
}

function getEnvCaseInsensitive(env, name) {
  if (env[name] !== undefined) return env[name];
  const lower = name.toLowerCase();
  for (const key of Object.keys(env)) {
    if (key.toLowerCase() === lower) return env[key];
  }
  return undefined;
}

function setEnvCaseInsensitive(env, name, value) {
  const next = { ...env };
  const lower = name.toLowerCase();
  for (const key of Object.keys(next)) {
    if (key.toLowerCase() === lower && key !== name) {
      delete next[key];
    }
  }
  next[name] = value;
  return next;
}

function getPathKey(env) {
  if (Object.hasOwn(env, 'PATH')) return 'PATH';
  for (const key of Object.keys(env)) {
    if (key.toUpperCase() === 'PATH') return key;
  }
  return 'PATH';
}

function getPathValue(env) {
  const key = getPathKey(env);
  return typeof env[key] === 'string' ? env[key] : '';
}

function normalizePathEntry(dir, platform) {
  const trimmed = dir.trim();
  if (platform === 'win32') {
    const stripped = trimmed.replace(/[\\/]+$/, '');
    return (stripped.endsWith(':') ? `${stripped}\\` : stripped).toLowerCase();
  }
  return trimmed.length > 1 ? trimmed.replace(/\/+$/, '') : trimmed;
}

function mergePathEntries(env, dirs, position, platform = process.platform) {
  if (!Array.isArray(dirs) || dirs.length === 0) return env;
  const sep = platform === 'win32' ? ';' : ':';
  const pathKey = getPathKey(env);
  const existingValue = getPathValue(env);
  const existingEntries = existingValue === '' ? [] : existingValue.split(sep).filter(Boolean);
  const seen = new Set(existingEntries.map((entry) => normalizePathEntry(entry, platform)));
  const additions = [];

  for (const dir of dirs) {
    if (typeof dir !== 'string' || dir.trim().length === 0) continue;
    const normalized = normalizePathEntry(dir, platform);
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    additions.push(dir.trim());
  }

  if (additions.length === 0) return env;
  const combined = position === 'prepend'
    ? [...additions, ...existingEntries]
    : [...existingEntries, ...additions];
  return {
    ...env,
    [pathKey]: combined.join(sep),
  };
}

function prependPathEntries(env, dirs, platform = process.platform) {
  return mergePathEntries(env, dirs, 'prepend', platform);
}

function appendPathEntries(env, dirs, platform = process.platform) {
  return mergePathEntries(env, dirs, 'append', platform);
}

function isExistingDir(dir) {
  try {
    return statSync(dir).isDirectory();
  } catch {
    return false;
  }
}

function isExistingFile(filePath) {
  if (typeof filePath !== 'string' || filePath.length === 0) return false;
  try {
    return statSync(filePath).isFile();
  } catch {
    return false;
  }
}

function isWritableDir(targetPath) {
  if (typeof targetPath !== 'string' || targetPath.trim().length === 0) return undefined;
  let current = targetPath.trim();
  while (true) {
    try {
      accessSync(current, fsConstants.F_OK);
      try {
        accessSync(current, fsConstants.W_OK);
        return true;
      } catch {
        return false;
      }
    } catch {
      const parent = dirname(current);
      if (parent === current) return false;
      current = parent;
    }
  }
}

async function skillsPresent(skillsDir) {
  try {
    await Promise.all(
      SKILL_NAMES.map((name) => access(join(skillsDir, name, 'SKILL.md'), fsConstants.R_OK)),
    );
    return true;
  } catch {
    return false;
  }
}

async function writeState(env, state) {
  const file = statePath(env);
  await mkdir(dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  await writeFile(temporary, `${JSON.stringify(state, null, 2)}\n`, { mode: 0o600 });
  await rename(temporary, file);
}

function parseVersion(text) {
  const match = /(\d+)\.(\d+)\.(\d+)/.exec(text);
  if (match === null) return undefined;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function versionAtLeast(current, minimum) {
  for (let index = 0; index < minimum.length; index += 1) {
    if (current[index] > minimum[index]) return true;
    if (current[index] < minimum[index]) return false;
  }
  return true;
}

/** The `tiana` CLI executable name for this platform. */
export function tianaCommand() {
  return commandName('tiana');
}

function commandName(name) {
  return process.platform === 'win32' ? `${name}.cmd` : name;
}

function findTianaExecutable(env, platform = process.platform) {
  const names = platform === 'win32' ? ['tiana.cmd', 'tiana.exe', 'tiana'] : ['tiana'];
  return findOnPath(getPathValue(env), names, platform);
}

function findTianaBinDir(env, platform = process.platform) {
  const executable = findTianaExecutable(env, platform);
  return executable !== undefined ? dirname(executable) : undefined;
}

function findPnpmHome(env, platform = process.platform) {
  const configured = env.PNPM_HOME?.trim();
  if (configured !== undefined && configured.length > 0) return configured;
  const executable = findOnPath(
    getPathValue(env),
    platform === 'win32' ? ['pnpm.cmd', 'pnpm.exe', 'pnpm'] : ['pnpm'],
    platform,
  );
  if (executable === undefined) return undefined;
  const candidate = dirname(executable);
  try {
    accessSync(candidate, fsConstants.W_OK);
    return candidate;
  } catch {
    return undefined;
  }
}

function isCommandOnPath(command, env, platform = process.platform) {
  if (typeof command !== 'string' || command.length === 0) return false;
  if (command.includes('/') || command.includes('\\')) {
    return isExistingFile(command);
  }
  if (platform === 'win32') {
    const base = command.replace(/\.(cmd|exe)$/i, '');
    return findOnPath(getPathValue(env), [`${base}.cmd`, `${base}.exe`, base], platform) !== undefined;
  }
  return findOnPath(getPathValue(env), [command], platform) !== undefined;
}

function findOnPath(pathValue, names, platform = process.platform) {
  const sep = platform === 'win32' ? ';' : ':';
  const mode = platform === 'win32' ? fsConstants.F_OK : fsConstants.X_OK;
  for (const directory of pathValue.split(sep)) {
    if (directory === '') continue;
    for (const name of names) {
      const candidate = join(directory, name);
      try {
        accessSync(candidate, mode);
        return candidate;
      } catch {
        // keep looking
      }
    }
  }
  return undefined;
}

function firstNonEmptyLine(text) {
  if (typeof text !== 'string') return '';
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.length > 0) return trimmed;
  }
  return '';
}

function createTailCollector(maxBytes = MAX_OUTPUT) {
  return { chunks: [], totalBytes: 0, maxBytes, truncated: false };
}

function appendTailChunk(collector, chunk) {
  const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
  if (buf.length === 0) return;
  if (buf.length >= collector.maxBytes) {
    if (collector.totalBytes > 0 || buf.length > collector.maxBytes) {
      collector.truncated = true;
    }
    collector.chunks = [buf.subarray(buf.length - collector.maxBytes)];
    collector.totalBytes = collector.maxBytes;
    return;
  }
  collector.chunks.push(buf);
  collector.totalBytes += buf.length;
  while (collector.totalBytes > collector.maxBytes) {
    collector.truncated = true;
    const excess = collector.totalBytes - collector.maxBytes;
    const first = collector.chunks[0];
    if (first.length <= excess) {
      collector.chunks.shift();
      collector.totalBytes -= first.length;
    } else {
      collector.chunks[0] = first.subarray(excess);
      collector.totalBytes -= excess;
    }
  }
}

function decodeTailCollector(collector) {
  if (collector.totalBytes === 0) return '';
  const buffer = collector.chunks.length === 1
    ? collector.chunks[0]
    : Buffer.concat(collector.chunks, collector.totalBytes);
  if (collector.truncated) {
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(buffer);
    } catch {
      let skip = 0;
      while (skip < 3 && skip < buffer.length && (buffer[skip] & 0xc0) === 0x80) {
        skip += 1;
      }
      if (skip > 0 && skip < buffer.length) {
        try {
          return new TextDecoder('utf-8', { fatal: true }).decode(buffer.subarray(skip));
        } catch {
          // Fall back to full GB18030/UTF-8 decoding.
        }
      }
    }
  }
  return decodeProcessOutput(buffer);
}

function lastOutput(result) {
  const output = `${result.stderr ?? ''}\n${result.stdout ?? ''}`.trim();
  return output.length > 0 ? output : '(no output)';
}

function throwIfAborted(signal) {
  if (signal?.aborted) throw abortError();
}

function abortError() {
  return Object.assign(new Error('Tiana bootstrap was cancelled'), { code: 'ABORTED' });
}

import { createHash } from 'node:crypto';
import { execFile as nodeExecFile, spawn as nodeSpawn } from 'node:child_process';
import { readFile as nodeReadFile } from 'node:fs/promises';

export const DARWIN_RSS_PS_ARGS = Object.freeze(['-axo', 'pid=,ppid=,rss=,command=']);
export const DARWIN_RSS_MAX_ROOTS = 32;
export const DARWIN_RSS_MAX_TREE_PIDS = 2048;
export const DARWIN_RSS_MAX_PROFILE_CHARS = 4096;
const PROTOCOL_VERSION = 1;
const MAX_LINE_CHARS = 512;

export function parsePsSnapshot(stdout, profile) {
  if (typeof profile !== 'string' || !profile.length || Buffer.byteLength(profile, 'utf8') > DARWIN_RSS_MAX_PROFILE_CHARS) throw new Error('Darwin RSS profile path is empty or exceeds its bound.');
  const marker = '--user-data-dir=' + profile;
  const rows = String(stdout).split('\n')
    .map(line => line.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(.*)$/))
    .filter(Boolean).map(row => ({ pid: Number(row[1]), ppid: Number(row[2]), rssKb: Number(row[3]), command: row[4] }));
  const rootSet = new Set(rows.filter(row => row.command.includes(marker)).map(row => row.pid));
  const roots = [...rootSet];
  if (roots.length > DARWIN_RSS_MAX_ROOTS || roots.some(pid => !Number.isSafeInteger(pid) || pid <= 0)) {
    throw new Error('Darwin RSS bootstrap roots exceed the configured bound.');
  }
  const ids = new Set(roots);
  let changed = true;
  while (changed) {
    changed = false;
    for (const row of rows) if (ids.has(row.ppid) && !ids.has(row.pid)) { ids.add(row.pid); changed = true; }
    if (ids.size > DARWIN_RSS_MAX_TREE_PIDS) throw new Error('Darwin RSS bootstrap tree exceeds the configured bound.');
  }
  return { roots, tree: rows.filter(row => ids.has(row.pid)).map(({ pid, ppid, rssKb }) => ({ pid, ppid, rssKb, rssBytes: rssKb * 1024 })) };
}

export function parsePsRootPids(stdout, profile) { return parsePsSnapshot(stdout, profile).roots; }

export function parseDarwinRssProtocolLine(line) {
  if (typeof line !== 'string' || line.length > MAX_LINE_CHARS || line.endsWith('\n')) return null;
  const fields = line.split('\t');
  if (fields[0] === 'READY' && fields.length === 2 && fields[1] === String(PROTOCOL_VERSION)) return { type: 'ready' };
  if ((fields[0] === 'SAMPLE' || fields[0] === 'FINAL') && fields.length === 4) {
    if (!fields.slice(1).every(field => /^\d+$/.test(field))) return null;
    const [timestamp, bytes, count] = fields.slice(1).map(Number);
    if (![timestamp, bytes, count].every(Number.isSafeInteger) || timestamp <= 0 || bytes <= 0 || count < 1 || count > DARWIN_RSS_MAX_TREE_PIDS) return null;
    return { type: fields[0] === 'FINAL' ? 'final' : 'sample', timestamp, bytes, count };
  }
  if (fields[0] === 'DROP' && fields.length === 2 && /^[a-z0-9-]{1,48}$/.test(fields[1])) return { type: 'drop', code: fields[1] };
  if (fields[0] === 'STOPPED' && fields.length === 2 && fields[1] === String(PROTOCOL_VERSION)) return { type: 'stopped' };
  return null;
}

export async function selectDarwinRssSampler({ enabled = false, platform = process.platform, binaryPath, expectedSha256, readFile = nodeReadFile } = {}) {
  if (!enabled || platform !== 'darwin' || !binaryPath || !/^[a-f0-9]{64}$/i.test(expectedSha256 ?? '')) return null;
  const bytes = await readFile(binaryPath);
  const actualSha256 = createHash('sha256').update(bytes).digest('hex');
  if (actualSha256 !== expectedSha256.toLowerCase()) return null;
  return Object.freeze({ kind: 'darwin-native-rss-v1', binaryPath, expectedSha256: actualSha256 });
}

function execFileText(execFile, file, args, options) {
  return new Promise((resolve, reject) => execFile(file, args, options, (error, stdout, stderr) => {
    if (error) reject(new Error(`RSS bootstrap ps failed: ${String(stderr || error.message).slice(0, 300)}`));
    else resolve(String(stdout));
  }));
}

export function buildHelperArgs(profile, roots, diagnostic = false) {
  const args = ['--profile', profile];
  for (const pid of roots) args.push('--root', String(pid));
  if (diagnostic) args.push('--diagnostic');
  return args;
}

function makeSession(child, { readyTimeoutMs, stopTimeoutMs, closeTimeoutMs }) {
  let lineBuffer = '', sawReady = false, sawStop = false, stopRequested = false, finalCount = 0, stopPromise = null, fatalError = null;
  let resolveReady, rejectReady, resolveFirst, rejectFirst, resolveStopped, resolveClosed;
  const readyPromise = new Promise((resolve, reject) => { resolveReady = resolve; rejectReady = reject; });
  const firstPromise = new Promise((resolve, reject) => { resolveFirst = resolve; rejectFirst = reject; });
  firstPromise.catch(() => {});
  const stoppedPromise = new Promise(resolve => { resolveStopped = resolve; });
  const closedPromise = new Promise(resolve => { resolveClosed = resolve; });
  const samples = [], drops = [];
  let peak = null, closeResult = null, lastTimestamp = -1;

  const setFailure = error => {
    fatalError ??= String(error?.message ?? error).slice(0, 500);
    const failure = new Error(fatalError);
    rejectReady?.(failure); rejectFirst?.(failure);
    resolveStopped({ error: fatalError });
  };
  const acceptLine = line => {
    const message = parseDarwinRssProtocolLine(line);
    if (!message) return setFailure(new Error('Malformed Darwin RSS helper protocol.'));
    if (message.type === 'ready') {
      if (sawReady || samples.length || sawStop) return setFailure(new Error('Unexpected duplicate helper readiness.'));
      sawReady = true; resolveReady(); return;
    }
    if (!sawReady || sawStop) return setFailure(new Error('RSS helper message arrived out of order.'));
    if (message.type === 'sample' || message.type === 'final') {
      if (message.type === 'sample' && finalCount) return setFailure(new Error('RSS sample arrived after final snapshot.'));
      if (message.type === 'final' && (!stopRequested || finalCount !== 0)) return setFailure(new Error('Unexpected or duplicate final RSS sample.'));
      if (message.timestamp < lastTimestamp) return setFailure(new Error('RSS helper timestamp moved backwards.'));
      if (message.type === 'sample' && message.timestamp === lastTimestamp) return setFailure(new Error('RSS helper repeated a sampling timestamp.'));
      lastTimestamp = message.timestamp;
      if (message.type === 'final') {
        finalCount++;
        // The earlier observation may lie inside the generation window while
        // the final whole-call observation only contributes to the peak.
        if (samples.at(-1)?.[0] !== message.timestamp) samples.push([message.timestamp, message.bytes]);
      } else {
        samples.push([message.timestamp, message.bytes]);
        if (samples.length === 1) resolveFirst();
      }
      peak = Math.max(peak ?? 0, message.bytes); return;
    }
    if (message.type === 'drop') {
      if (finalCount) return setFailure(new Error('RSS drop record arrived after final snapshot.'));
      drops.push(message.code); return;
    }
    if (message.type === 'stopped') {
      if (!stopRequested || finalCount !== 1) return setFailure(new Error('RSS helper stopped without exactly one final snapshot.'));
      sawStop = true; resolveStopped({}); return;
    }
  };
  const onData = chunk => {
    lineBuffer += chunk.toString('utf8');
    if (lineBuffer.length > MAX_LINE_CHARS && !lineBuffer.includes('\n')) return setFailure(new Error('RSS helper protocol line exceeded its bound.'));
    let newline;
    while ((newline = lineBuffer.indexOf('\n')) >= 0) {
      const line = lineBuffer.slice(0, newline);
      lineBuffer = lineBuffer.slice(newline + 1);
      acceptLine(line);
    }
  };
  child.stdout?.on('data', onData);
  child.stderr?.on('data', () => {}); // Native diagnostics never leak unbounded stderr into receipts.
  child.on('error', error => setFailure(error));
  child.stdin?.on?.('error', error => setFailure(error));
  child.on('close', (code, signal) => {
    closeResult = { code, signal };
    if (lineBuffer.length) setFailure(new Error('RSS helper closed with a partial protocol line.'));
    if (!sawStop || code !== 0) setFailure(new Error(`RSS helper exited before valid shutdown (${code ?? signal}).`));
    resolveClosed(closeResult);
  });

  const withTimeout = (promise, ms, label) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms} ms.`)), ms);
    promise.then(value => { clearTimeout(timer); resolve(value); }, error => { clearTimeout(timer); reject(error); });
  });
  const reap = async ({ terminate = false } = {}) => {
    if (closeResult) return closeResult;
    if (terminate) { try { child.kill('SIGTERM'); } catch {} }
    try { return await withTimeout(closedPromise, closeTimeoutMs, 'RSS helper natural close'); }
    catch {
      if (!terminate) {
        setFailure(new Error('RSS helper did not close after its stop reply.'));
        return reap({ terminate: true });
      }
      try { child.kill('SIGKILL'); } catch {}
      try { return await withTimeout(closedPromise, closeTimeoutMs, 'RSS helper forced reap'); }
      catch (error) { setFailure(error); throw new Error(`RSS helper could not be reaped: ${String(error.message ?? error).slice(0, 300)}`); }
    }
  };

  return {
    async ready() { await withTimeout(readyPromise, readyTimeoutMs, 'RSS helper initialization'); },
    async firstSample() {
      await this.ready();
      await withTimeout(firstPromise, readyTimeoutMs, 'first native RSS snapshot');
      if (fatalError || closeResult) throw new Error(fatalError ?? 'RSS helper exited during startup.');
    },
    stop() {
      if (stopPromise) return stopPromise;
      stopPromise = (async () => {
        stopRequested = true;
        if (!fatalError && !closeResult) {
          try { child.stdin.write('STOP\n', error => { if (error) setFailure(error); }); }
          catch (error) { setFailure(error); }
        }
        if (!fatalError) {
          try { await withTimeout(stoppedPromise, stopTimeoutMs, 'RSS helper shutdown'); }
          catch (error) { setFailure(error); }
        }
        const closed = await reap({ terminate: Boolean(fatalError) });
        if (closed?.code !== 0 && !fatalError) fatalError = `RSS helper exited (${closed?.code ?? closed?.signal}).`;
        if (finalCount !== 1 && !fatalError) fatalError = 'RSS helper final snapshot missing.';
        return fatalError ? { peak: null, samples: [], drops: [], error: fatalError } : { peak, samples: samples.map(point => [...point]), drops: [...drops] };
      })();
      return stopPromise;
    },
    async abort() { setFailure(new Error('RSS helper startup aborted.')); return reap({ terminate: true }); }
  };
}

export async function startDarwinRssSampler({
  selection, profile, platform = process.platform,
  execFile = nodeExecFile, spawn = nodeSpawn, readFile = nodeReadFile,
  readyTimeoutMs = 5000, stopTimeoutMs = 10000, closeTimeoutMs = 3000,
} = {}) {
  if (platform !== 'darwin' || selection?.kind !== 'darwin-native-rss-v1') return null;
  const bytes = await readFile(selection.binaryPath);
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== selection.expectedSha256) throw new Error('Darwin RSS helper changed after selection.');
  const stdout = await execFileText(execFile, 'ps', DARWIN_RSS_PS_ARGS, { encoding: 'utf8', timeout: 2000, maxBuffer: 8000000 });
  const { roots } = parsePsSnapshot(stdout, profile);
  if (!roots.length) throw new Error('Darwin RSS helper found no profile-matched Chrome roots.');
  let child;
  try { child = spawn(selection.binaryPath, buildHelperArgs(profile, roots), { stdio: ['pipe', 'pipe', 'pipe'] }); }
  catch (error) { throw new Error(`Unable to start Darwin RSS helper: ${error.message}`); }
  const session = makeSession(child, { readyTimeoutMs, stopTimeoutMs, closeTimeoutMs });
  try { await session.firstSample(); }
  catch (error) { await session.abort(); throw error; }
  return { stop: () => session.stop() };
}

export async function enumerateDarwinRssOnce({ selection, profile, platform = process.platform, execFile = nodeExecFile, spawn = nodeSpawn, readFile = nodeReadFile } = {}) {
  if (platform !== 'darwin' || selection?.kind !== 'darwin-native-rss-v1') throw new Error('A verified Darwin RSS helper selection is required.');
  const bytes = await readFile(selection.binaryPath);
  if (createHash('sha256').update(bytes).digest('hex') !== selection.expectedSha256) throw new Error('Darwin RSS helper digest changed.');
  const stdout = await execFileText(execFile, 'ps', DARWIN_RSS_PS_ARGS, { encoding: 'utf8', timeout: 2000, maxBuffer: 8000000 });
  const bootstrap = parsePsSnapshot(stdout, profile);
  const roots = bootstrap.roots;
  if (!roots.length) throw new Error('No profile-matched Chrome roots found.');
  const child = spawn(selection.binaryPath, buildHelperArgs(profile, roots, true), { stdio: ['ignore', 'pipe', 'pipe'] });
  return new Promise((resolve, reject) => {
    let text = '', rows = [], summary = null, failed = false, stopped = false, settled = false;
    const timer = setTimeout(() => fail(new Error('Darwin RSS diagnostic timed out after 10 seconds.')), 10000);
    const finishError = error => { if (settled) return; settled = true; clearTimeout(timer); reject(error); };
    const fail = error => {
      if (failed) return;
      failed = true;
      try { child.kill('SIGTERM'); } catch {}
      const killTimer = setTimeout(() => { try { child.kill('SIGKILL'); } catch {} }, 500);
      child.once('close', () => { clearTimeout(killTimer); finishError(error); });
      if (child.exitCode !== null || child.signalCode) { clearTimeout(killTimer); finishError(error); }
    };
    child.stdout.on('data', chunk => {
      text += chunk.toString('utf8');
      if (text.length > 1024 * 1024) return fail(new Error('Diagnostic output exceeded one MiB.'));
      let newline;
      while ((newline = text.indexOf('\n')) >= 0) {
        const fields = text.slice(0, newline).split('\t'); text = text.slice(newline + 1);
        if (fields[0] === 'READY' && fields[1] === '1') continue;
        if (fields[0] === 'DIAG' && fields.length === 4) summary = { timestamp: Number(fields[1]), count: Number(fields[2]), rssBytes: Number(fields[3]) };
        else if (fields[0] === 'PID' && fields.length === 7) rows.push({ pid: Number(fields[1]), ppid: Number(fields[2]), uid: Number(fields[3]), startSec: Number(fields[4]), startUsec: Number(fields[5]), rssBytes: Number(fields[6]) });
        else if (fields[0] === 'STOPPED' && fields.length === 2 && fields[1] === '1') stopped = true;
        else return fail(new Error('Malformed diagnostic output.'));
        if ((fields[0] === 'DIAG' && ![summary.timestamp, summary.count, summary.rssBytes].every(Number.isSafeInteger)) ||
            (fields[0] === 'PID' && ![...Object.values(rows.at(-1))].every(Number.isSafeInteger))) return fail(new Error('Malformed diagnostic numeric field.'));
      }
    });
    child.on('error', error => finishError(error));
    child.on('close', (code, signal) => {
      if (failed || settled) return;
      if (text.length || code !== 0 || !stopped || !summary || summary.count !== rows.length || summary.rssBytes !== rows.reduce((sum, row) => sum + row.rssBytes, 0)) return finishError(new Error(`Darwin RSS diagnostic failed (${code ?? signal}).`));
      const psByPid = new Map(bootstrap.tree.map(row => [row.pid, row]));
      const apiByPid = new Map(rows.map(row => [row.pid, row]));
      const samePidSet = psByPid.size === apiByPid.size && [...psByPid.keys()].every(pid => apiByPid.has(pid));
      const samePerProcessRss = samePidSet && [...psByPid].every(([pid, row]) => apiByPid.get(pid).rssBytes === row.rssBytes && apiByPid.get(pid).ppid === row.ppid);
      settled = true; clearTimeout(timer);
      resolve({ roots, ...summary, rows, psTree: bootstrap.tree, comparison: { samePidSet, samePerProcessRss,
        psRssBytes: bootstrap.tree.reduce((sum, row) => sum + row.rssBytes, 0), apiRssBytes: summary.rssBytes } });
    });
  });
}

import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { execFile } from 'node:child_process';

const PS_ARGS = ['-axo', 'pid=,ppid=,rss=,command='];

export function selectChromeTreeRss(rows, profile) {
  const roots = rows.filter(r => r.command.includes('--user-data-dir=' + profile)).map(r => r.pid);
  const ids = new Set(roots);
  let grew = true;
  while (grew) { grew = false; for (const row of rows) if (ids.has(row.ppid) && !ids.has(row.pid)) { ids.add(row.pid); grew = true; } }
  if (!ids.size) return null;
  return rows.filter(row => ids.has(row.pid)).reduce((sum, row) => sum + row.rssKb * 1024, 0);
}

function parsePsOutput(stdout, profile) {
  const rows = stdout.split('\n').map(line => line.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(.*)$/)).filter(Boolean)
    .map(r => ({ pid: Number(r[1]), ppid: Number(r[2]), rssKb: Number(r[3]), command: r[4] }));
  return selectChromeTreeRss(rows, profile);
}

/** Shared serialized tick/finalization machine, also used by focused fake-clock tests. */
export function createSamplerMachine({ sample, onSample, onAttempt = () => {}, intervalMs = 500, setIntervalFn = setInterval, clearIntervalFn = clearInterval, onStop }) {
  let busy = false, stopping = false, finalStarted = false, timer;
  const finish = () => { if (stopping && !busy && finalStarted) onStop(); };
  const run = (isFinal = false) => {
    if (busy || (stopping && !isFinal)) return;
    if (isFinal) finalStarted = true;
    busy = true;
    Promise.resolve().then(sample).then(value => { if (value !== null && value !== undefined) onSample(value); }, () => {})
      .finally(onAttempt)
      .finally(() => { busy = false; if (isFinal) finish(); else if (stopping && !finalStarted) run(true); });
  };
  run();
  timer = setIntervalFn(() => { if (!stopping) run(); }, intervalMs);
  return () => {
    if (stopping) return;
    stopping = true;
    clearIntervalFn(timer);
    if (!busy) run(true);
  };
}

function samplePs(profile) {
  return new Promise((resolve, reject) => execFile('ps', PS_ARGS,
    { encoding: 'utf8', timeout: 2000, maxBuffer: 8000000 },
    (error, stdout) => error ? reject(error) : resolve(parsePsOutput(stdout, profile))));
}

if (!isMainThread && workerData?.role === 'chrome-rss-sampler') {
  let peak = null;
  const samples = [];
  let readySent = false, stopSampling;
  stopSampling = createSamplerMachine({
    sample: () => samplePs(workerData.profile),
    onSample(bytes) { const at = Date.now(); samples.push([at, bytes]); peak = Math.max(peak ?? 0, bytes); },
    onAttempt() { if (!readySent) { readySent = true; parentPort.postMessage({ type: 'ready' }); } },
    onStop() { parentPort.postMessage({ type: 'stopped', peak, samples }); }
  });
  parentPort.on('message', message => { if (message === 'stop') stopSampling(); });
}

/** Start off-thread sampling; readiness follows the first attempted snapshot. */
export async function startChromeRssSampler(profile, { enabled = true, platform = process.platform, WorkerClass = Worker } = {}) {
  if (!enabled || platform === 'win32') return { stop: async () => ({ peak: null, samples: [] }) };
  let worker;
  try { worker = new WorkerClass(new URL(import.meta.url), { workerData: { role: 'chrome-rss-sampler', profile } }); }
  catch (error) { return failedHandle(error); }
  let resolveReady;
  const ready = new Promise(resolve => { resolveReady = resolve; });
  let resolveStopped, stopPromise, terminalError = null, validStopReply = false;
  const fail = error => {
    terminalError ??= String(error?.message ?? error);
    resolveReady();
    if (resolveStopped) resolveStopped({ peak: null, samples: [], error: terminalError });
    Promise.resolve().then(() => worker.terminate()).catch(() => {});
  };
  worker.on('message', message => {
    if (message.type === 'ready') resolveReady();
    if (message.type === 'stopped') {
      if (resolveStopped) {
        validStopReply = true;
        Promise.resolve().then(() => worker.terminate())
          .then(() => resolveStopped(message), error => resolveStopped({ peak: null, samples: [], error: `RSS worker termination failed: ${error?.message ?? error}` }));
      }
      else fail(new Error('RSS worker stopped before caller requested stop'));
    }
  });
  worker.on('error', fail);
  worker.on('exit', code => { if (!validStopReply) fail(new Error(`RSS worker exited (${code})`)); });
  await ready;
  return {
    stop() {
      if (!stopPromise) stopPromise = new Promise(resolve => {
        resolveStopped = result => resolve({ peak: result.peak ?? null, samples: (result.samples ?? []).map(point => [...point]), ...(result.error || terminalError ? { error: result.error ?? terminalError } : {}) });
        if (terminalError) resolveStopped({ peak: null, samples: [], error: terminalError });
        else { try { worker.postMessage('stop'); } catch (error) { fail(error); } }
      });
      return stopPromise;
    }
  };
}

function failedHandle(error) {
  const message = String(error?.message ?? error);
  return { stop: async () => ({ peak: null, samples: [], error: message }) };
}

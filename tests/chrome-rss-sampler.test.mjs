import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createSamplerMachine, selectChromeTreeRss, startChromeRssSampler } from '../lib/chrome-rss-sampler.mjs';

function deferred() { let resolve; const promise = new Promise(r => { resolve = r; }); return { promise, resolve }; }
const turn = () => new Promise(resolve => setImmediate(resolve));

test('includes the profile root and all descendants, excluding unrelated trees', () => {
  const rows = [
    { pid: 10, ppid: 1, rssKb: 100, command: 'chrome --user-data-dir=/tmp/p' },
    { pid: 11, ppid: 10, rssKb: 20, command: 'renderer' },
    { pid: 12, ppid: 11, rssKb: 5, command: 'utility grandchild' },
    { pid: 13, ppid: 1, rssKb: 900, command: 'other --user-data-dir=/tmp/other' }
  ];
  assert.equal(selectChromeTreeRss(rows, '/tmp/p'), 125 * 1024);
  assert.equal(selectChromeTreeRss([{ pid: 3, ppid: 1, rssKb: 42, command: 'chrome' }], '/tmp/p'), null);
});

test('idle stop performs exactly one final attempt', async () => {
  let calls = 0, done = 0;
  let tick;
  const stop = createSamplerMachine({ sample: async () => ++calls, onSample() {}, setIntervalFn: fn => (tick = fn, 1), clearIntervalFn() {}, onStop: () => done++ });
  await turn();
  stop(); await turn(); await turn();
  assert.equal(calls, 2); assert.equal(done, 1);
  tick(); await turn(); assert.equal(calls, 2);
});

test('busy stop drains the active attempt then performs exactly one final attempt', async () => {
  const active = deferred(); let calls = 0, done = 0;
  const stop = createSamplerMachine({ sample: () => ++calls === 1 ? active.promise : Promise.resolve(calls), onSample() {}, setIntervalFn: () => 1, clearIntervalFn() {}, onStop: () => done++ });
  await turn(); assert.equal(calls, 1);
  stop(); active.resolve(1); await turn(); await turn(); await turn();
  assert.equal(calls, 2); assert.equal(done, 1);
});

test('failed worker startup settles readiness and stop with unavailable evidence', async () => {
  class FailedWorker extends EventEmitter { constructor() { super(); setImmediate(() => this.emit('error', new Error('startup failed'))); } postMessage() {} terminate() { return Promise.resolve(1); } }
  const sampler = await Promise.race([
    startChromeRssSampler('/tmp/profile', { WorkerClass: FailedWorker }),
    new Promise((_, reject) => setTimeout(() => reject(new Error('startup hung')), 200))
  ]);
  const result = await sampler.stop();
  assert.deepEqual(result.samples, []); assert.equal(result.peak, null); assert.match(result.error, /startup failed/);
});

test('valid stop reply survives expected exit 1 and resolves only after termination', async () => {
  const termination = deferred(); let terminateCalls = 0;
  class StopWorker extends EventEmitter {
    constructor(_url, options) { super(); assert.equal(options.workerData.role, 'chrome-rss-sampler'); setImmediate(() => this.emit('message', { type: 'ready' })); }
    postMessage() { this.emit('message', { type: 'stopped', peak: 77, samples: [[1, 77]] }); }
    terminate() { terminateCalls++; this.emit('exit', 1); return termination.promise; }
  }
  const sampler = await startChromeRssSampler('/tmp/profile', { WorkerClass: StopWorker });
  let settled = false;
  const stopping = sampler.stop().then(value => { settled = true; return value; });
  await turn(); assert.equal(settled, false); assert.equal(terminateCalls, 1);
  termination.resolve(1);
  assert.deepEqual(await stopping, { peak: 77, samples: [[1, 77]] });
});

test('unexpected exit 0 while stop is pending settles with unavailable evidence', async () => {
  class ExitWorker extends EventEmitter {
    constructor() { super(); setImmediate(() => this.emit('message', { type: 'ready' })); }
    postMessage() { this.emit('exit', 0); }
    terminate() { return Promise.resolve(1); }
  }
  const sampler = await startChromeRssSampler('/tmp/profile', { WorkerClass: ExitWorker });
  const result = await Promise.race([sampler.stop(), new Promise((_, reject) => setTimeout(() => reject(new Error('stop hung')), 200))]);
  assert.equal(result.peak, null); assert.deepEqual(result.samples, []); assert.match(result.error, /exited \(0\)/);
});

test('sample failures still settle after one final attempt', async () => {
  let calls = 0, done = 0;
  const stop = createSamplerMachine({ sample: async () => { calls++; throw new Error('ps unavailable'); }, onSample() {}, setIntervalFn: () => 1, clearIntervalFn() {}, onStop: () => done++ });
  await turn(); stop(); await turn(); await turn();
  assert.equal(calls, 2); assert.equal(done, 1);
});

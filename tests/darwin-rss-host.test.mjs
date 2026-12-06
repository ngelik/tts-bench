import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { createHash } from 'node:crypto';
import {
  buildHelperArgs, parseDarwinRssProtocolLine, parsePsRootPids, selectDarwinRssSampler, startDarwinRssSampler
} from '../lib/darwin-rss-host.mjs';

const binary = Buffer.from('private fake helper');
const digest = createHash('sha256').update(binary).digest('hex');
const psOutput = '  42  1  8192 /Applications/Google Chrome.app/Contents/MacOS/Google Chrome --user-data-dir=/tmp/audio8-profile\n  43 42 4096 renderer\n  44  1 1024 chrome --user-data-dir=/tmp/other-profile\n';
const execFileOk = (_file, _args, _options, callback) => callback(null, psOutput, '');
const readFileOk = async () => binary;

class FakeChild extends EventEmitter {
  constructor({ mode = 'normal' } = {}) {
    super(); this.mode = mode; this.stdout = new PassThrough(); this.stderr = new PassThrough(); this.writes = []; this.kills = [];
    this.stdin = new EventEmitter();
    this.stdin.write = (line, callback) => {
      this.writes.push(line);
      if (this.mode === 'epipe') setImmediate(() => { const error = Object.assign(new Error('EPIPE'), { code: 'EPIPE' }); callback?.(error); this.stdin.emit('error', error); });
      if (line === 'STOP\n' && ['normal', 'delayed-close', 'same-ms-final'].includes(this.mode)) setImmediate(() => {
        const timestamp = this.mode === 'same-ms-final' ? 1000 : 1100;
        this.stdout.write(`FINAL\t${timestamp}\t3072\t2\nSTOPPED\t1\n`);
        if (this.mode === 'delayed-close') setTimeout(() => { this.stdout.end(); this.emit('close', 0, null); }, 30);
        else { this.stdout.end(); this.emit('close', 0, null); }
      });
      return true;
    };
    setImmediate(() => {
      if (this.mode === 'startup-exit') { this.emit('close', 1, null); return; }
      this.stdout.write('READY\t1\nSAMPLE\t1000\t2048\t2\n');
      if (this.mode === 'malformed') setTimeout(() => this.stdout.write('BOGUS\n'), 0);
      if (this.mode === 'backwards') setTimeout(() => this.stdout.write('SAMPLE\t999\t2048\t2\n'), 0);
      if (this.mode === 'early-close') { this.stdout.end(); this.emit('close', 0, null); }
    });
  }
  kill(signal) {
    this.kills.push(signal);
    if (!this.killed) { this.killed = true; setImmediate(() => { this.stdout.end(); this.emit('close', signal === 'SIGKILL' ? 137 : 143, signal); }); }
    return true;
  }
}

test('profile bootstrap deduplicates matching roots and keeps profile substring semantics', () => {
  assert.deepEqual(parsePsRootPids(psOutput, '/tmp/audio8-profile'), [42]);
  assert.deepEqual(parsePsRootPids(psOutput, '/tmp/not-present'), []);
  assert.throws(() => parsePsRootPids(psOutput, '/x'.repeat(3000)), /exceeds its bound/);
});

test('helper argv excludes executable path and uses bounded profile/tree settings', () => {
  assert.deepEqual(buildHelperArgs('/tmp/audio8-profile', [42]), ['--profile', '/tmp/audio8-profile', '--root', '42']);
  assert.deepEqual(buildHelperArgs('/tmp/audio8-profile', [42], true), ['--profile', '/tmp/audio8-profile', '--root', '42', '--diagnostic']);
  assert.equal(parseDarwinRssProtocolLine('SAMPLE\t1.0\t2\t1'), null);
});

test('protocol parser accepts only bounded real samples and control records', () => {
  assert.deepEqual(parseDarwinRssProtocolLine('SAMPLE\t1234\t4096\t8'), { type: 'sample', timestamp: 1234, bytes: 4096, count: 8 });
  assert.deepEqual(parseDarwinRssProtocolLine('FINAL\t1235\t5120\t8'), { type: 'final', timestamp: 1235, bytes: 5120, count: 8 });
  assert.deepEqual(parseDarwinRssProtocolLine('DROP\tsnapshot'), { type: 'drop', code: 'snapshot' });
  for (const line of ['SAMPLE\tNaN\t4\t1', 'SAMPLE\t1\t-1\t1', 'SAMPLE\t1\t4\t0', 'STOPPED\t2', 'SAMPLE\t1\t4\t1\n', 'X'.repeat(513)]) {
    assert.equal(parseDarwinRssProtocolLine(line), null);
  }
});

test('native selection requires explicit opt-in and exact helper digest', async () => {
  assert.equal(await selectDarwinRssSampler({ enabled: false, platform: 'darwin', binaryPath: '/ignored', expectedSha256: digest, readFile: readFileOk }), null);
  assert.equal(await selectDarwinRssSampler({ enabled: true, platform: 'linux', binaryPath: '/ignored', expectedSha256: digest, readFile: readFileOk }), null);
  assert.equal(await selectDarwinRssSampler({ enabled: true, platform: 'darwin', binaryPath: '/fake/helper', expectedSha256: digest, readFile: readFileOk }).then(value => value.kind), 'darwin-native-rss-v1');
  assert.equal(await selectDarwinRssSampler({ enabled: true, platform: 'darwin', binaryPath: '/fake/helper', expectedSha256: '0'.repeat(64), readFile: readFileOk }), null);
});

test('persistent helper stop is idempotent and returns only after one final sample and reap', async () => {
  let psCalls = 0, child, exe, spawnedArgs;
  const selection = { kind: 'darwin-native-rss-v1', binaryPath: '/fake/helper', expectedSha256: digest };
  const sampler = await startDarwinRssSampler({
    selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk,
    execFile: (...args) => { psCalls++; return execFileOk(...args); },
    spawn: (path, args) => { exe = path; spawnedArgs = args; return (child = new FakeChild()); }, readyTimeoutMs: 100, stopTimeoutMs: 100, closeTimeoutMs: 100
  });
  assert.equal(psCalls, 1);
  assert.equal(exe, '/fake/helper');
  assert.deepEqual(spawnedArgs, ['--profile', '/tmp/audio8-profile', '--root', '42']);
  const first = sampler.stop(), second = sampler.stop();
  assert.strictEqual(first, second);
  assert.deepEqual(await first, { peak: 3072, samples: [[1000, 2048], [1100, 3072]], drops: [] });
  assert.deepEqual(child.writes, ['STOP\n']);
  assert.equal(child.kills.length, 0);
});

test('waits for natural post-STOPPED close without terminating a valid helper', async () => {
  let child;
  const selection = { kind: 'darwin-native-rss-v1', binaryPath: '/fake/helper', expectedSha256: digest };
  const sampler = await startDarwinRssSampler({ selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk,
    execFile: execFileOk, spawn: () => (child = new FakeChild({ mode: 'delayed-close' })), readyTimeoutMs: 100, stopTimeoutMs: 100, closeTimeoutMs: 100 });
  const result = await sampler.stop();
  assert.equal(result.error, undefined);
  assert.deepEqual(child.kills, []);
});

test('same-millisecond final measurement contributes to peak without replacing the earlier row', async () => {
  const selection = { kind: 'darwin-native-rss-v1', binaryPath: '/fake/helper', expectedSha256: digest };
  const sampler = await startDarwinRssSampler({ selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk,
    execFile: execFileOk, spawn: () => new FakeChild({ mode: 'same-ms-final' }), readyTimeoutMs: 100, stopTimeoutMs: 100, closeTimeoutMs: 100 });
  assert.deepEqual(await sampler.stop(), { peak: 3072, samples: [[1000, 2048]], drops: [] });
});

for (const mode of ['malformed', 'early-close', 'epipe']) {
  test(`${mode} settles with empty unavailable evidence`, async () => {
    let child;
    const selection = { kind: 'darwin-native-rss-v1', binaryPath: '/fake/helper', expectedSha256: digest };
    let sampler;
    if (mode === 'early-close') {
      await assert.rejects(startDarwinRssSampler({ selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk,
        execFile: execFileOk, spawn: () => (child = new FakeChild({ mode })), readyTimeoutMs: 100, closeTimeoutMs: 100 }), /exited before valid shutdown/);
      return;
    }
    sampler = await startDarwinRssSampler({ selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk,
      execFile: execFileOk, spawn: () => (child = new FakeChild({ mode })), readyTimeoutMs: 100, stopTimeoutMs: 30, closeTimeoutMs: 100 });
    const result = await sampler.stop();
    assert.equal(result.peak, null);
    assert.deepEqual(result.samples, []);
    assert.ok(result.error);
    assert.ok(child.kills.length > 0);
  });
}

test('startup exit settles rather than leaving the sampler readiness pending', async () => {
  const selection = { kind: 'darwin-native-rss-v1', binaryPath: '/fake/helper', expectedSha256: digest };
  await assert.rejects(startDarwinRssSampler({
    selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk, execFile: execFileOk,
    spawn: () => new FakeChild({ mode: 'startup-exit' }), readyTimeoutMs: 100, closeTimeoutMs: 100
  }), /exited before valid shutdown/);
});

test('backwards wall-clock sample fails closed and reaps helper', async () => {
  let child;
  const selection = { kind: 'darwin-native-rss-v1', binaryPath: '/fake/helper', expectedSha256: digest };
  const sampler = await startDarwinRssSampler({ selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk,
    execFile: execFileOk, spawn: () => (child = new FakeChild({ mode: 'backwards' })), readyTimeoutMs: 100, stopTimeoutMs: 20, closeTimeoutMs: 100 });
  const result = await sampler.stop();
  assert.equal(result.peak, null);
  assert.deepEqual(result.samples, []);
  assert.match(result.error, /timestamp moved backwards/);
  assert.deepEqual(child.kills, ['SIGTERM']);
});

test('shutdown timeout kills and waits for helper close before resolving unavailable evidence', async () => {
  let child;
  const selection = { kind: 'darwin-native-rss-v1', binaryPath: '/fake/helper', expectedSha256: digest };
  const sampler = await startDarwinRssSampler({
    selection, profile: '/tmp/audio8-profile', platform: 'darwin', readFile: readFileOk, execFile: execFileOk,
    spawn: () => (child = new FakeChild({ mode: 'no-stop-reply' })), readyTimeoutMs: 100, stopTimeoutMs: 10, closeTimeoutMs: 100
  });
  const result = await sampler.stop();
  assert.match(result.error, /shutdown timed out/);
  assert.deepEqual(child.kills, ['SIGTERM']);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { createSanoWebNanoAdapter, SANO_WEB_NANO_VOICES } from '../web/adapters/sano-web-nano.mjs';
import { getModel } from '../lib/catalog.mjs';
import { defaultFixtureForModel, getBenchmarkFixture } from '../lib/benchmark-fixtures.mjs';

test('each official Sano nano voice has a matching fixture and standalone asset closure', () => {
  assert.equal(Object.keys(SANO_WEB_NANO_VOICES).length, 14);
  for (const [key, language] of Object.entries(SANO_WEB_NANO_VOICES)) {
    const model = getModel('sano-web-' + key);
    assert.deepEqual(model.support.languages, [language]);
    assert.equal(getBenchmarkFixture(defaultFixtureForModel(model.id)).language, language);
    assert.deepEqual(model.backends, ['cpu']);
    if (key === 'heartnano-dsp') {
      for (const suffix of [
        'heartnano_dsp.js',
        'trellis_frontend.js',
        'snt_g2p.js',
        'snt_g2p.wasm',
        'snt_g2p.data',
      ])
        assert.ok(
          model.assets.some((a) => a.target.endsWith('/' + suffix)),
          suffix,
        );
      assert.equal(model.assets.filter((a) => a.kind === 'model-weights').length, 2);
      continue;
    }
    for (const suffix of [
      'nano_piper_voice.js',
      'nano_dsp.js',
      'nano_front.js',
      'piper_front.js',
      'snt_g2p_piper18.js',
      'snt_g2p_piper18.wasm',
      'snt_g2p_piper18.data',
    ])
      assert.ok(
        model.assets.some((a) => a.target.endsWith('/' + suffix)),
        suffix,
      );
    assert.equal(model.assets.filter((a) => a.kind === 'model-weights').length, key === 'en-hfc-26k' ? 1 : 2);
  }
});

test('Sano nano GPU requests report unsupported without spawning worker', async () => {
  const old = globalThis.Worker;
  globalThis.Worker = class {
    constructor() {
      throw Error('unexpected worker');
    }
  };
  try {
    const r = await createSanoWebNanoAdapter('amy-nano').initialize({ backend: 'webgpu' });
    assert.equal(r.status, 'unsupported');
    assert.equal(r.capability.gpuDispatchVerified, false);
  } finally {
    if (old === undefined) delete globalThis.Worker;
    else globalThis.Worker = old;
  }
});

test('Sano nano adapter delivers streamed samples once in order', async () => {
  const old = globalThis.Worker;
  class WorkerMock {
    postMessage(m) {
      queueMicrotask(() => {
        if (m.action === 'generate') {
          this.onmessage({ data: { id: m.id, event: 'pcm', samples: Float32Array.of(1) } });
          this.onmessage({ data: { id: m.id, event: 'pcm', samples: Float32Array.of(2) } });
          this.onmessage({ data: { id: m.id, value: { sampleRate: 24000, completedChunkId: m.chunk.id } } });
        } else this.onmessage({ data: { id: m.id, value: { status: 'measured' } } });
      });
    }
    terminate() {
      this.terminated = true;
    }
  }
  globalThis.Worker = WorkerMock;
  try {
    const adapter = createSanoWebNanoAdapter('amy-nano');
    await adapter.initialize({ backend: 'cpu' });
    let calls = 0;
    const r = await adapter.generateChunk({ id: 9, text: 'hello' }, { onFirstPcm: () => calls++ });
    assert.equal(calls, 1);
    assert.deepEqual(
      r.parts.map((x) => x[0]),
      [1, 2],
    );
    assert.equal(r.completedChunkId, 9);
    await adapter.dispose();
  } finally {
    if (old === undefined) delete globalThis.Worker;
    else globalThis.Worker = old;
  }
});

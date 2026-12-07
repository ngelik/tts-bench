import assert from 'node:assert/strict';
import test from 'node:test';

test('English Voca profiles resolve the legacy full fixture and reject other languages', async t => {
  let reply;
  globalThis.self = { postMessage(message) { reply = message; } };
  t.after(() => { delete globalThis.self; });
  await import('../web/workers/english-voca-onnx.mjs');
  for (const modelId of ['tiny-voca-english', 'wilga-en']) {
    // Use the unsupported provider to inspect the resolved settings without loading weights.
    const options = { modelId, backend: 'webgpu', fixtureId: 'english-20k-v1' };
    await self.onmessage({ data: { id: 1, action: 'initialize', options } });
    assert.equal(reply.value.status, 'unsupported');
    assert.equal(reply.value.settings.language, 'en');
    for (const override of [{ language: 'pl' }, { fixtureId: 'pl-article-v1' }]) {
      await self.onmessage({ data: { id: 2, action: 'initialize', options: { ...options, ...override } } });
      assert.match(reply.error, /Expected an English speech profile/);
    }
  }
});

import assert from 'node:assert/strict';
import test from 'node:test';

const policyUrl = 'http://localhost/models/audio8-realistic/provider-policy-v2.json';
const policy = {version:2, autoregressive:{webgpu:['webgpu','wasm']}, codec:['wasm']};

test('Audio8 initialization recovers only from recognized Cache Storage errors', async t => {
  const previous = {self:globalThis.self, caches:globalThis.caches, fetch:globalThis.fetch};
  const worker = {location:new URL('http://localhost/web/workers/audio8.mjs')};
  globalThis.self = worker;
  try {
    await import('../web/workers/audio8.mjs');
    const verify = async ({cacheError, secondFetchError, expectedFetches, expectedError}) => {
      const requests = [];
      const replies = [];
      let cached;
      let puts = 0;
      worker.postMessage = reply => replies.push(reply);
      globalThis.caches = {open:async () => ({
        match:async () => cached,
        async put(url, response) {
          puts++;
          assert.equal(url, policyUrl);
          if (cacheError) throw cacheError;
          cached = response;
        },
      })};
      globalThis.fetch = async url => {
        requests.push(url);
        if (requests.length === 2 && secondFetchError) throw secondFetchError;
        return Response.json(policy);
      };
      await worker.onmessage({data:{id:1, action:'initialize', options:{backend:'webgpu'}}});
      assert.equal(puts, 1);
      assert.deepEqual(requests, Array(expectedFetches).fill(policyUrl));
      const [reply] = replies;
      if (expectedError) {
        assert.equal(reply.error, expectedError);
      } else {
        assert.equal(reply.value.status, 'unsupported');
        assert.equal(reply.value.reason, 'Chrome does not expose WebGPU');
      }
    };

    await t.test('uses the cached response after a successful write', () => verify({expectedFetches:1}));
    for (const name of ['NetworkError', 'QuotaExceededError']) {
      await t.test('uses the same pinned URL after ' + name, () => verify({
        cacheError:new DOMException('Cache Storage write failed', name), expectedFetches:2,
      }));
    }
    await t.test('propagates an unrelated error even when the message mentions Cache.put()', () => verify({
      cacheError:new Error('Cache.put() failed'), expectedError:'Cache.put() failed', expectedFetches:1,
    }));
    await t.test('propagates a failed direct fetch after one fallback', () => verify({
      cacheError:new DOMException('Cache Storage write failed', 'NetworkError'),
      secondFetchError:new TypeError('Direct model load failed'), expectedError:'Direct model load failed', expectedFetches:2,
    }));
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  }
});

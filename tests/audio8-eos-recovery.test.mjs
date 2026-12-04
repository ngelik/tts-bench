import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { Audio8CodecAllocationError, Audio8MissingEosError, decodeCodes } from '../web/audio8/generation.mjs';
import { AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS, fragmentAudio8TextV1 } from '../web/audio8/sentence-fragments-v1.mjs';

const workerUrl = new URL('../web/workers/audio8.mjs', import.meta.url);
const worker = await readFile(workerUrl, 'utf8');
const split = text => fragmentAudio8TextV1(text, {maxCodePoints:Math.floor(Array.from(text).length / 2)});
const allocationMessage = 'failed to call OrtRun(). ERROR_CODE: 6, ERROR_MESSAGE: std::bad_alloc';

function buildWorker(generateCodes, decode = async (_, __, codes) => codes, isolatedDecode = decode) {
  const runtimes = [];
  class CodecWorker {
    constructor() { runtimes.push(this); }
    terminate() { this.retired = true; }
    async postMessage(message) {
      const {id, action, codes} = message;
      let value, error;
      try {
        if (action === 'initialize') {
          value = {provider:'wasm',modelRevision:'04313606782af6b9a1aa93724555bc7b64ba9197',
            onnxRuntimeWeb:'1.31.1',codecGraph:'codec_decoder_fp16',wasmThreads:6,
            wasmRuntimeSha256:'ca319e9539cd0f1e291cf56074760121eaf39650f5dbf84b6e52c07f4b2944ec'};
        } else if (action === 'decode') {
          value = {pcm:await isolatedDecode(null, null, codes),webgpuDispatches:0,provider:'wasm'};
        }
      } catch (failure) {
        error = {kind:failure instanceof Audio8CodecAllocationError ? 'codec-allocation' : 'decoder-error',
          name:failure.name,message:failure.message,webgpuDispatches:0};
      }
      this.onmessage({data:{id,value,error}});
    }
  }
  const script = worker.replace(/^import .*;\n/gmu, '').replaceAll('import.meta.url',JSON.stringify(workerUrl.href));
  const methods = runInNewContext(script + `
    activeLanguage = 'ru';
    sessions.decoder = {release:async () => {}};
    ({
      recover:(text, span, fragment, consume) => generateCodesWithAdaptiveEosRecovery(
        text, span, fragment, consume, {generateCalls:0, lastRecoveryError:null, codecFreshFailureSeen:false}),
      generate:generateSentenceFragmentParts,
      dispose,
    });
  `, {
    self:{}, Worker:CodecWorker, URL, Audio8CodecAllocationError, Audio8MissingEosError,
    AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS, fragmentAudio8TextV1,
    promptTokens:(_, text) => text, generateCodes, decodeCodes:decode,
  });
  return {...methods,runtimes};
}

test('Audio8 passes successful requests through once', async () => {
  const calls = [];
  const output = [];
  const {recover} = buildWorker(async (_, __, text) => { calls.push(text); return text; });
  await recover('Простой запрос.', 0, 0, codes => output.push(codes));
  assert.deepEqual(calls, ['Простой запрос.']);
  assert.deepEqual(output, calls);
});

test('Audio8 preserves exact numeric text and emits the first recovered PCM before generating the next part', async () => {
  const whole = 'A native sentence contains 1,8 million units and several other words.';
  const fragments = split(whole);
  assert.equal(fragments.join(''), whole);
  assert.equal(fragments.filter(text => text.includes('1,8')).length, 1);
  assert.ok(fragments.length > 1);
  const events = [];
  const {generate} = buildWorker(async (_, __, text) => {
    events.push(['generate', text]);
    if (text === whole) throw new Audio8MissingEosError(1024);
    return text;
  }, async (_, __, codes) => { events.push(['decode', codes]); return codes; });
  const {parts} = await generate(whole, 6, () => events.push(['first-pcm']));
  assert.deepEqual(Array.from(parts), fragments);
  assert.deepEqual(events, [['generate',whole],['generate',fragments[0]],['decode',fragments[0]],['first-pcm'],
    ...fragments.slice(1).flatMap(part => [['generate',part],['decode',part]])]);
});

test('Audio8 aborts on an unrelated inference error without subdividing', async () => {
  const original = new Error('Audio8 reached 1024 codec frames without EOS');
  let calls = 0;
  const {recover} = buildWorker(async () => { calls++; throw original; });
  await assert.rejects(recover('Words with natural boundaries.', 6, 2, () => {}), error => {
    assert.equal(error.cause, original);
    assert.match(error.message, /source span 6, fragment 2/u);
    return true;
  });
  assert.equal(calls, 1);
});

test('Audio8 leaves indivisible numeric tokens whole', async () => {
  let calls = 0;
  const {recover} = buildWorker(async () => { calls++; throw new Audio8MissingEosError(1024); });
  await assert.rejects(recover('12\u202f345,67', 6, 2, () => {}), error => {
    assert.ok(error instanceof Audio8MissingEosError);
    assert.equal(error.maxFrames, 1024);
    return true;
  });
  assert.equal(calls, 1);
});

test('Audio8 shares its seven-call budget across an unbalanced split tree', async () => {
  const parent = 'One deliberately oversized request contains different lexical units and native numbers';
  const children = split(parent);
  assert.equal(children.length, 3);
  assert.ok(1 + children.length + children.flatMap(split).length > 7);
  const missing = new Set([parent, ...children]);
  const attempted = [];
  const {recover} = buildWorker(async (_, __, text) => {
    attempted.push(text);
    if (missing.has(text)) throw new Audio8MissingEosError(1024);
    return text;
  });
  await assert.rejects(recover(parent, 6, 2, () => {}), error => {
    assert.ok(error instanceof Audio8MissingEosError);
    assert.match(error.message, /source span 6, fragment 2/u);
    return true;
  });
  assert.equal(attempted.length, 7);
});

test('Audio8 stops after two subdivisions when EOS remains absent', async () => {
  const parent = 'One deliberately oversized request contains different lexical units and native numbers';
  const first = split(parent)[0];
  const second = split(first)[0];
  assert.ok(parent.length > first.length && first.length > second.length);
  const attempted = [];
  const {recover} = buildWorker(async (_, __, text) => {
    attempted.push(text);
    throw new Audio8MissingEosError(1024);
  });
  await assert.rejects(recover(parent, 6, 2, () => {}), Audio8MissingEosError);
  assert.deepEqual(attempted, [parent, first, second]);
});

test('Audio8 classifies the exact decoder allocation error and disposes the input tensor', async () => {
  let disposals = 0;
  class Tensor { dispose() { disposals++; } }
  const allocation = new Error(allocationMessage);
  const unrelated = new Error('failed to call OrtRun(). ERROR_CODE: 6, ERROR_MESSAGE: invalid input');
  const invoke = error => decodeCodes({Tensor}, {run:async () => { throw error; }}, new BigInt64Array(10));
  await assert.rejects(invoke(allocation), error => {
    assert.ok(error instanceof Audio8CodecAllocationError);
    assert.equal(error.cause, allocation);
    return true;
  });
  await assert.rejects(invoke(unrelated), error => error === unrelated);
  assert.equal(disposals, 2);
});

test('Audio8 decoder recovery reuses the EOS budget and emits only successful PCM in source order', async () => {
  const whole = 'One deliberately oversized request contains different lexical units and native numbers';
  const children = split(whole);
  const firstChildren = split(children[0]);
  const events = [];
  const {generate} = buildWorker(async (_, __, text) => {
    events.push(['ar', text]);
    if (text === children[0]) throw new Audio8MissingEosError(1024);
    return text;
  }, async (_, __, text) => {
    events.push(['codec', text]);
    if (text === whole) throw new Audio8CodecAllocationError(allocationMessage);
    return text;
  });
  const {parts} = await generate(whole, 6, () => events.push(['first-pcm']));
  const output = Array.from(parts);
  assert.deepEqual(output, [...firstChildren, ...children.slice(1)]);
  assert.equal(output.join(''), whole);
  assert.deepEqual(events.filter(([stage]) => stage === 'ar').map(([,text]) => text),
    [whole, children[0], ...firstChildren, ...children.slice(1)]);
  assert.ok(events.findIndex(([stage]) => stage === 'first-pcm') <
            events.findIndex(([stage,text]) => stage === 'ar' && text === children[1]));
  assert.equal(events.filter(([stage]) => stage === 'first-pcm').length, 1);
});

test('Audio8 adds source context to unrelated decoder errors without retrying', async () => {
  const failure = new Error('invalid tensor shape');
  let attempts = 0;
  const {generate} = buildWorker(async (_, __, text) => { attempts++; return text; }, async () => { throw failure; });
  await assert.rejects(generate('One exact source request.', 6, () => {}), error => {
    assert.ok(error.cause === failure || error.cause?.cause === failure);
    assert.match(error.message, /source span 6, fragment 0.*codec decoding failed/u);
    return true;
  });
  assert.equal(attempts, 1);
});

test('Audio8 retries the same codebooks in a fresh codec worker and keeps that worker on success', async () => {
  const calls = [];
  const {generate,dispose,runtimes} = buildWorker(async (_, __, text) => {
    calls.push(['ar',text]);
    return text;
  }, async (_, __, codes) => {
    calls.push(['integrated',codes]);
    throw new Audio8CodecAllocationError(allocationMessage);
  },async (_, __, codes) => {
    calls.push(['isolated',codes]);
    return codes;
  });
  const first = await generate('First source request.', 74, () => {});
  const second = await generate('Second source request.', 75, () => {});
  assert.deepEqual(Array.from(first.parts), ['First source request.']);
  assert.deepEqual(Array.from(second.parts), ['Second source request.']);
  assert.equal(first.dispatchEvidence.codecDecodeAttempts,2);
  assert.equal(first.dispatchEvidence.codecRuntimeResets,1);
  assert.equal(second.dispatchEvidence.codecDecodeAttempts,1);
  assert.equal(second.dispatchEvidence.codecRuntimeResets,0);
  assert.deepEqual(calls,[
    ['ar','First source request.'],['integrated','First source request.'],['isolated','First source request.'],
    ['ar','Second source request.'],['isolated','Second source request.'],
  ]);
  assert.equal(runtimes.length,1);
  await dispose();
  assert.equal(runtimes[0].retired,true);
});

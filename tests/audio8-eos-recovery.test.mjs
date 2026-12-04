import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { Audio8MissingEosError } from '../web/audio8/generation.mjs';
import { AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS, fragmentAudio8TextV1 } from '../web/audio8/sentence-fragments-v1.mjs';

const worker = await readFile(new URL('../web/workers/audio8.mjs', import.meta.url), 'utf8');
const split = text => fragmentAudio8TextV1(text, {maxCodePoints:Math.floor(Array.from(text).length / 2)});

function buildWorker(generateCodes, decodeCodes = async (_, __, codes) => codes) {
  return runInNewContext(worker.replace(/^import .*;\n/gmu, '') + `
    activeLanguage = 'ru';
    ({
      recover:(text, span, fragment, consume) => generateCodesWithAdaptiveEosRecovery(
        text, span, fragment, consume, {generateCalls:0, lastMissingEos:null}),
      generate:generateSentenceFragmentParts,
    });
  `, {
    self:{}, Audio8MissingEosError, AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS, fragmentAudio8TextV1,
    promptTokens:(_, text) => text, generateCodes, decodeCodes,
  });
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
  const output = await generate(whole, 6, () => events.push(['first-pcm']));
  assert.deepEqual(Array.from(output), fragments);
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

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getModel } from '../lib/catalog.mjs';
import { phones, speechCodes, referenceCodes, resolveEnglish, normalize2e } from '../web/workers/neutts-text.mjs';

test('NeuTTS English profiles lock both publisher digests and the same Dave reference', () => {
  const nano = getModel('neutts-nano-q4'), air = getModel('neutts-air-q4');
  assert.deepEqual(nano.backends, ['cpu']);
  assert.deepEqual(air.backends, ['cpu']);
  assert.equal(air.assets[0].sha256, 'bf66dc21b7588fe720cbdfeac1595e7b7c780515f8d8f1ff9a29062e4ac9119e');
  assert.equal(nano.assets[0].sha256, '85466ca06aeb487e5e8d0263367166e125969e3f4b07245db009aee223702c86');
  assert.equal(air.assets[1].sha256, '3ddd9e56396e6029e0e948ac0255c89c803f981f23dcf4c154f50820bd74a6b3');
  assert.deepEqual(nano.assets.slice(1).map(a => a.sha256), air.assets.slice(1).map(a => a.sha256));
  assert.throws(() => referenceCodes(new ArrayBuffer(2700), 'dave'), /layout/);
});

test('NeuTTS keeps boundaries around punctuation and expands times', async () => {
  const echo = (text, locale) => { assert.equal(locale, 'en-us'); return [text]; };
  assert.equal(await phones('At 7:10 each morning, she said: "Yes!"', echo), 'At seven ten each morning, she said: "Yes!"');
  await assert.rejects(phones('No phones', () => []), /Missing/);
  await assert.rejects(phones('<|speech_1|>', echo), /Invalid/);
});

test('NeuTTS rejects token limits, empty audio, text and invalid codec values', () => {
  const codes = (text, finish_reason = 'stop') => speechCodes({ text, finish_reason });
  const valid = '<|speech_0|><|speech_65535|>';
  assert.deepEqual(codes(valid), Int32Array.of(0, 65535));
  assert.throws(() => codes(valid, 'length'), /stop/);
  for (const text of ['', 'abc' + valid, valid + '<|speech_65536|>', '<|speech_1|>']) assert.throws(() => codes(text));
});

test('2E uses the BPE prompt frontend and its own speaker and converted graph', () => {
  const twoE = getModel('neutts-2e-local-q8');
  assert.equal(twoE.support.voiceCount, 4);
  assert.deepEqual(twoE.support.languages, ['en']);
  assert.equal(twoE.assets[0].generated.artifactPath, 'neutts-2e-local-Q8_0.gguf');
  assert.ok(twoE.assets.some(asset => asset.target.endsWith('emily.pt')));
  assert.equal(normalize2e('“It’s ７:10.”'), '"It\'s 7:10."');
  assert.throws(() => normalize2e('<|speech_0|>'), /Invalid/);
});

test('NeuTTS accepts the legacy full English fixture and its smoke language only', () => {
  assert.equal(resolveEnglish('english-20k-v1', undefined), 'en');
  assert.equal(resolveEnglish('english-20k-v1', 'en'), 'en');
  assert.throws(() => resolveEnglish('english-20k-v1', 'fr'), /English/);
  assert.throws(() => resolveEnglish('fr-article-v1', undefined), /English/);
});

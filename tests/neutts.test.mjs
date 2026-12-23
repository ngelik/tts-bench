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

import { nanoTranslations, resolveLanguage, splitSingleton } from '../web/workers/neutts-text.mjs';
import { frontendLanguagesForModel, requiredFixtureForModel } from '../lib/benchmark-fixtures.mjs';
import { audioAttribution } from '../tools/audio.mjs';

test('Nano Q8 binds each translated article, eSpeak runtime, publisher revision and voice', () => {
  for (const [profile, config] of Object.entries(nanoTranslations)) {
    const id = 'neutts-' + profile + '-q8', model = getModel(id);
    const { fixture, language, voice, revision } = config;
    assert.equal(model.modelRevision, revision);
    assert.equal(requiredFixtureForModel(id), fixture);
    assert.deepEqual(frontendLanguagesForModel(id), [language]);
    assert.deepEqual(model.support.languages, [language]);
    assert.equal(resolveLanguage(profile, fixture, language), language);
    assert.throws(() => resolveLanguage(profile, 'english-20k-v1', language), /article/);
    assert.throws(() => resolveLanguage(profile, fixture, 'en'), /article/);
    assert.ok(model.assets.some(a => a.target.endsWith('/' + voice.toLowerCase() + '.pt')));
    assert.ok(model.assets.some(a => a.target.endsWith('/espeak-ng.wasm')));
    assert.ok(model.assets.some(a => a.target.endsWith(profile + '-Q8_0.gguf')));
    const credit = audioAttribution(id, language, model.displayName);
    assert.ok(credit.includes(voice) && credit.includes('Neuphonic') && !credit.includes('English'));
  }
});

test('Localized speech keeps numeral groups, strips switching flags and removes French syllable dashes', async () => {
  const heard = [];
  assert.equal(await phones('Bonjour, 1,8 !', (piece, locale) => {
    heard.push([piece, locale]);
    return [piece === 'Bonjour' ? 'bɔ̃-ʒˈuʁ' : '(fr)œ̃'];
  }, 'fr-fr'), 'bɔ̃ʒˈuʁ, œ̃ !');
  assert.deepEqual(heard, [['Bonjour', 'fr-fr'], ['1,8', 'fr-fr']]);
  for (const locale of ['de', 'es']) {
    assert.equal(await phones('7:10.', (piece, lang) => {
      assert.equal(piece, '7:10');
      assert.equal(lang, locale);
      return ['a-b'];
    }, locale), 'a-b.');
  }
});

test('Spanish v2 only splits a normally stopped singleton and keeps all text in order', () => {
  const choice = { text: '<|speech_19634|>', finish_reason: 'stop' };
  const source = '   Una prueba. Otra frase bien clara.';
  const pieces = splitSingleton(source, choice);
  assert.deepEqual(pieces, ['   Una prueba.', ' Otra frase bien clara.']);
  assert.equal(pieces.join(''), source);
  assert.equal(splitSingleton('unidad', choice), null);
  assert.equal(splitSingleton(source, { ...choice, finish_reason: 'length' }), null);
  for (const text of ['', choice.text.repeat(2), '<|speech_65536|>', 'oops']) {
    assert.equal(splitSingleton(source, { ...choice, text }), null);
  }
  assert.throws(() => speechCodes(choice), /sequence/);
});

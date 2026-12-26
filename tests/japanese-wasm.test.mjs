import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getModel } from '../lib/catalog.mjs';
import { getModelParameters } from '../lib/model-parameters.mjs';
import { japaneseText, readings, checkUtterances } from '../web/workers/japanese-text.mjs';

test('Japanese benchmark span boundaries preserve numbers and identifiers', () => {
  const text = readFileSync('fixtures/ja-article-v1.txt', 'utf8');
  const { chunks } = JSON.parse(readFileSync('fixtures/ja-article-v1.chunks.json'));
  const rendered = chunks.map(({ start, end }) => japaneseText(text.slice(start, end))).join('');
  assert.equal(rendered, japaneseText(text));
  assert.match(rendered, /三万一千四百ドル/);
  assert.match(rendered, /エーハイフン十七/);
  assert.equal(japaneseText('8.5×11'), '八てんごかける十一');
  assert.throws(() => japaneseText('unknown'), /Unhandled/);
});

test('Koyori keeps small kana and long vowels together without losing any morae', () => {
  const kana = 'シャー'.repeat(57);
  const pieces = [...readings('「海」。', () => kana, new Set('海'))];
  assert.equal(pieces.join(''), kana);
  assert.equal(pieces.length, 3);
  assert.ok(pieces.every(p => /^(シャー)+$/.test(p)));
  assert.throws(() => [...readings('海', () => '?', new Set('海'))], /Invalid/);
  assert.throws(() => [...readings('海', () => 'ウミ', new Set())], /Unknown/);
});

test('chibi-tts rejects unknown phones and incomplete readings', () => {
  const p = [{ sentence: '日本。', text: 'n i h o N' }];
  checkUtterances('日本', p);
  assert.throws(() => checkUtterances('日本語', p));
  assert.throws(() => checkUtterances('日本', [{ ...p[0], text: '<unk>' }]));
});

test('Japanese WASM profiles declare their actual providers and voices', () => {
  for (const [id, voices, count] of [['koyori-tts-nano', 1, 122599], ['chibi-tts-int4', 2, 14809070]]) {
    const m = getModel(id);
    assert.deepEqual(m.backends, ['cpu']);
    assert.deepEqual(m.support.languages, ['ja']);
    assert.equal(m.support.bundledVoiceCount, voices);
    assert.equal(getModelParameters(id).parameterCount, count);
    assert.ok(m.assets.every(a => a.url.includes('/' + m.modelRevision + '/') || a.url.includes('/chibi-yomi/')));
  }
});

test('Koyori date range retains both years and never passes the invalid nasal prolongation to WASM', () => {
  const years = japaneseText('「1962–1974」と');
  const units = [...readings(years, () => 'センー', new Set(years))];
  assert.equal(units.join(''), 'センキュウヒャクロクジュウニカラセンキュウヒャクナナジュウヨンと');
});

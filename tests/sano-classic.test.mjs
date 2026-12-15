import test from 'node:test';
import assert from 'node:assert/strict';
import { SANO_CLASSIC_PROFILES } from '../web/adapters/sano-classic-profiles.mjs';
import { createSanoClassicAdapter } from '../web/adapters/sano-classic.mjs';

test('classic catalog has all requested profiles and exact locale assignments', () => {
  assert.equal(Object.keys(SANO_CLASSIC_PROFILES).length, 24);
  assert.equal(SANO_CLASSIC_PROFILES['sano-web-portuguese'].language, 'pt-BR');
  assert.equal(SANO_CLASSIC_PROFILES['sano-web-portuguese-tiny'].language, 'pt-BR');
  assert.equal(SANO_CLASSIC_PROFILES['sano-web-chinese-xiaoya'].language, 'zh-Hans');
  assert.equal(SANO_CLASSIC_PROFILES['sano-web-nepali'].language, 'ne');
  assert.ok(Object.keys(SANO_CLASSIC_PROFILES).every((k) => !k.endsWith('-nano')));
  assert.throws(() => createSanoClassicAdapter('sano-web-amy'));
});

test('classic adapter rejects GPU without starting a worker', async () => {
  const adapter = createSanoClassicAdapter('sano-web-russian');
  const info = await adapter.initialize({ backend: 'webgpu' });
  assert.equal(info.status, 'unsupported');
  assert.equal(info.backendEffective, 'none');
  assert.equal(info.settings.language, 'ru');
  await adapter.dispose();
});

test('classic pieces preserve source characters and do not split surrogate pairs', async () => {
  const { readFile } = await import('node:fs/promises');
  const { runInNewContext } = await import('node:vm');
  const code = await readFile(new URL('../web/workers/sano-classic.js', import.meta.url), 'utf8');
  const split = runInNewContext(`${code}\nsplitText`, { self: {} });
  const input = `${'x'.repeat(119)}🐦${' y'.repeat(120)}`;
  const parts = split(input);
  assert.equal(parts.join(''), input);
  assert.ok(parts.every((piece) => !/[\uD800-\uDBFF]$/.test(piece) && !/^[\uDC00-\uDFFF]/.test(piece)));
  assert.ok(parts.every((piece) => piece.length <= 121));
});

test('classic phoneme limits fail closed at the runtime cap and above the model limit', async () => {
  const { readFile } = await import('node:fs/promises');
  const { runInNewContext } = await import('node:vm');
  const code = await readFile(new URL('../web/workers/sano-classic.js', import.meta.url), 'utf8');
  const check = runInNewContext(`${code}\nmeta = {front_dims:{d_max_tokens:333}}; checkIdCount`, {
    self: {},
  });
  assert.doesNotThrow(() => check(333));
  assert.throws(() => check(334), /exceeds safe/);
  assert.throws(() => check(0), /exceeds safe/);
  assert.throws(() => check(1024), /exceeds safe/);
});

test('Chinese splitting keeps numeric expressions whole and source text intact', async () => {
  const { readFile } = await import('node:fs/promises');
  const { runInNewContext } = await import('node:vm');
  const code = await readFile(new URL('../web/workers/sano-classic.js', import.meta.url), 'utf8');
  const split = runInNewContext(`${code}\nmeta = {phoneme_type:'pinyin'}; splitText`, { self: {} });
  const input = `${'文'.repeat(61)}123.45${'字'.repeat(100)}`;
  const parts = split(input);
  assert.equal(parts.join(''), input);
  assert.ok(parts.every((piece) => piece.length <= 64));
  assert.ok(parts.some((piece) => piece.includes('123.45')));
});

test('classic token overflow re-phonemizes complete words and never clips IDs', async () => {
  const { readFile } = await import('node:fs/promises');
  const { runInNewContext } = await import('node:vm');
  const code = await readFile(new URL('../web/workers/sano-classic.js', import.meta.url), 'utf8');
  const pieces = runInNewContext(
    `${code}
    meta = {front_dims: {d_max_tokens: 7}};
    idsFor = async piece => { checkIdCount(piece.length); return piece; };
    utterances`,
    { self: {} },
  );
  const source = 'one two three four five';
  const output = [];
  for await (const piece of pieces(source)) output.push(piece);
  assert.equal(output.join(''), source);
  assert.ok(output.every(piece => piece.length <= 7));
  await assert.rejects(pieces('indivisible').next(), /exceeds safe/);
});

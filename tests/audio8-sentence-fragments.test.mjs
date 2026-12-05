import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { getBenchmarkFixture } from '../lib/benchmark-fixtures.mjs';
import { AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS, fragmentAudio8TextV1 } from '../web/audio8/sentence-fragments-v1.mjs';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const hasSpeech = text => /[\p{L}\p{N}]/u.test(text);

function checkedFragments(text, options) {
  const fragments = fragmentAudio8TextV1(text, options);
  assert.equal(fragments.join(''), text);
  assert.ok(fragments.every(hasSpeech));
  return fragments;
}

test('Audio8 limits internal requests while preserving numeric tokens and punctuation order', () => {
  assert.deepEqual(checkedFragments('A. «! . B.'), ['A. ', '«! . B.']);
  const number = '12\u202f345,67';
  const text = 'Mot '.repeat(20) + number + ' final.';
  assert.ok(checkedFragments(text, { maxCodePoints: 32 }).some(fragment => fragment.includes(number)));
  const longWord = 'x'.repeat(120);
  assert.deepEqual(checkedFragments(longWord, { maxCodePoints: 32 }), [longWord]);
});

test('Audio8 requests cover every approved non-English canonical chunk', async () => {
  // Exercise the worker's routing policy with the real fragmenter and no inference.
  const worker = await read('../web/workers/audio8.mjs');
  const workerUrl = new URL('../web/workers/audio8.mjs', import.meta.url);
  const script = worker.replace(/^import .*;\n/gmu, '').replaceAll('import.meta.url',JSON.stringify(workerUrl.href));
  const requests = runInNewContext(script + `
    (language, text) => {
      activeLanguage = language;
      return sentenceRequests(text);
    }
  `, {self:{}, AUDIO8_SENTENCE_FRAGMENT_MAX_CODE_POINTS, fragmentAudio8TextV1});
  const matrix = await read('../docs/campaigns/multilingual-v3/matrix.tsv');
  const [header, ...lines] = matrix.trimEnd().split('\n');
  const columns = header.split('\t');
  const rows = lines.map(line => Object.fromEntries(line.split('\t').map((value, index) => [columns[index], value])))
    .filter(row => row.model === 'audio8-realistic-0.6b-int4');
  assert.equal(rows.length, 18);
  for (const { fixtureId, language, backend } of rows) {
    const fixture = getBenchmarkFixture(fixtureId);
    assert.equal(fixture.language, language);
    assert.equal(backend, 'webgpu');
    const article = await read(`../fixtures/${fixture.articleFile}`);
    const { chunks } = JSON.parse(await read(`../fixtures/${fixture.chunksFile}`));
    const maxCodePoints = { ar: 44, sv: 74 }[language];
    const options = maxCodePoints ? { maxCodePoints } : undefined;
    let index = 0;
    for (const { id, start, end } of chunks) {
      assert.equal(start, index);
      const text = article.slice(start, end);
      const fragments = checkedFragments(text, options);
      if (language === 'zh-Hans' && start === 0) assert.equal([...fragments[0]].length, 27);
      if (maxCodePoints) assert.ok(fragments.every(fragment => [...fragment].length <= maxCodePoints));
      if (language === 'ar' && id === 0) assert.equal([...fragments[0]].length, 42);
      if (language === 'sv' && id === 2) {
        assert.equal([...fragments[0]].length, 74);
        assert.ok(fragments[1].includes('"Var det varningsklockan?"'));
      }
      const actual = Array.from(requests(language, text));
      if (language === 'it' && id === 90) {
        const split = checkedFragments(fragments[1], {maxCodePoints:74});
        assert.equal([...fragments[1]].length, 94);
        assert.deepEqual(split.map(request => [...request].length), [74, 20]);
        assert.ok(split[0].includes('1,8 milioni'));
        assert.deepEqual(actual, [fragments[0], ...split, ...fragments.slice(2)]);
      } else if (language === 'ar' && id === 18) {
        const original = 'وَتِسْعِمِائَةٍ وَأَرْبَعَةٍ وَسَبْعِينَ"،';
        const replacement = ['وَتِسْعِمِائَةٍ ', 'وَأَرْبَعَةٍ وَسَبْعِينَ"،'];
        assert.equal(article.split(original).length - 1, 1);
        assert.equal(fragments[5], original);
        assert.deepEqual(replacement.map(request => [...request].length), [16, 26]);
        assert.equal(replacement.join(''), original);
        assert.deepEqual(actual, [...fragments.slice(0, 5), ...replacement, ...fragments.slice(6)]);
      } else {
        assert.deepEqual(actual, fragments, `${fixtureId} chunk ${id}`);
      }
      index = end;
    }
    assert.equal(index, article.length);
  }
});

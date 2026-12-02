import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { getBenchmarkFixture } from '../lib/benchmark-fixtures.mjs';
import { fragmentAudio8TextV1 } from '../web/audio8/sentence-fragments-v1.mjs';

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
      const fragments = checkedFragments(article.slice(start, end), options);
      if (language === 'zh-Hans' && start === 0) assert.equal([...fragments[0]].length, 27);
      if (maxCodePoints) assert.ok(fragments.every(fragment => [...fragment].length <= maxCodePoints));
      if (language === 'ar' && id === 0) assert.equal([...fragments[0]].length, 42);
      if (language === 'sv' && id === 2) {
        assert.equal([...fragments[0]].length, 74);
        assert.ok(fragments[1].includes('"Var det varningsklockan?"'));
      }
      index = end;
    }
    assert.equal(index, article.length);
  }
});

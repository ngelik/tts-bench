import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { assetAppliesToFixture } from '../lib/assets.mjs';
import { getModel } from '../lib/catalog.mjs';
import { miniLanguage, miniSegments, miniVoices } from '../web/workers/neutts-mini-profile.mjs';
import { audioAttribution } from '../tools/audio.mjs';

const model = getModel('neutts-mini-1');
const read = name => readFileSync(new URL('../fixtures/' + name, import.meta.url), 'utf8');
const { fixtures } = JSON.parse(read('registry.json'));

test('Mini 1 verifies each stock voice and scopes Chinese and Japanese dependencies', () => {
  assert.equal(model.support.voiceCount, 22);
  assert.equal(model.support.bundledVoiceCount, 9);
  assert.deepEqual(model.support.languages, Object.keys(miniVoices));
  for (const [language, voice] of Object.entries(miniVoices)) {
    const files = model.assets.filter(a => assetAppliesToFixture(a, language)).map(a => a.target);
    assert.deepEqual(files.filter(f => f.endsWith('.mtv')), ['models/neutts-mini-1/' + voice.toLowerCase() + '.mtv']);
    assert.equal(files.some(f => f.endsWith('sys.dic')), language === 'ja');
    assert.equal(files.some(f => f.endsWith('zh_g2p.bin')), language === 'zh-Hans');
    const credit = audioAttribution('neutts-mini-1', language, model.displayName);
    assert.ok(credit.includes(voice));
    assert.ok(credit.includes(language === 'en' ? 'Common Voice' : 'FLEURS'));
  }
});

test('Mini 1 preserves every article chunk and rejects wrong fixtures and languages', () => {
  assert.equal(miniLanguage('english-20k-v1', undefined), 'en');
  assert.throws(() => miniLanguage('de-article-v1', undefined));
  assert.throws(() => miniLanguage('fr-article-v1', 'de'));
  assert.throws(() => miniLanguage('en-article-v1', 'en'));
  assert.throws(() => miniLanguage('es-ar-article-v1', 'es-AR'));
  for (const language of Object.keys(miniVoices)) {
    const f = fixtures.find(f => f.language === language);
    assert.equal(miniLanguage(f.id, language), language);
    const article = read(f.articleFile);
    const chunks = JSON.parse(read(f.chunksFile));
    const parts = (chunks.chunks ?? chunks).map(c => {
      const text = article.slice(c.start, c.end);
      const segments = miniSegments(text, language);
      assert.equal(segments.join(''), text);
      assert.ok(segments.every(s => s.length <= ({ ko: 76, ja: 54, 'zh-Hans': 52 }[language] ?? 160)));
      return text;
    });
    assert.equal(parts.join(''), article);
  }
});

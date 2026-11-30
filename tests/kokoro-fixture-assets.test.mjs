import assert from 'node:assert/strict';
import test from 'node:test';
import { assetAppliesToFixture, assetLock } from '../lib/assets.mjs';
import { sameCampaignRegistration } from '../tools/result-selection.mjs';

const model = assetLock().models['kokoro-82m'];
const assetsFor = locale => model.assets.filter(asset => assetAppliesToFixture(asset, locale));
const presets = {
  'es-ES':'ef_dora', fr:'ff_siwis', hi:'hf_alpha', it:'if_sara',
  ja:'jf_alpha', 'pt-BR':'pf_dora', 'zh-Hans':'zf_xiaobei',
};

test('Kokoro English keeps its original asset closure and current receipt eligibility', () => {
  const english = assetsFor('en');
  assert.deepEqual(english.map(asset => asset.id), [
    'kokoro-82m-config.json', 'kokoro-82m-tokenizer.json', 'kokoro-82m-tokenizer_config.json',
    'kokoro-82m-onnx-model.onnx', 'kokoro-82m-voices-af_heart.bin', 'kokoro-82m-espeak-license',
  ]);
  const previous = {...model, assets:english};
  assert.equal(sameCampaignRegistration('kokoro-82m',model,previous,'cpu','en'),true);
  assert.equal(sameCampaignRegistration('kokoro-82m',model,previous,'webgpu','ja'),false);
});

test('Kokoro locks a distinct preset and the relevant frontend for each approved fixture', () => {
  for (const [locale, voice] of Object.entries(presets)) {
    const extra = assetsFor(locale).filter(asset => asset.fixtureLanguages);
    assert.deepEqual(extra.filter(asset => asset.kind === 'voice').map(asset => asset.id),
                     [`kokoro-82m-voices-${voice}.bin`]);
    assert.equal(extra.some(asset => asset.id === 'kokoro-82m-mandarin-v1-frontend'),locale === 'zh-Hans');
    assert.equal(extra.some(asset => asset.id === 'kokoro-82m-tiny-voca-ja-v3-pyopenjtalk-wheel'),locale === 'ja');
    assert.equal(extra.some(asset => asset.id === 'kokoro-espeak-ng-wasm'),locale !== 'ja' && locale !== 'zh-Hans');
    assert.ok(extra.every(asset => asset.fixtureLanguages.includes(locale)));
  }
});

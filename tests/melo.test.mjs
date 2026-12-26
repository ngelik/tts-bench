import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {getModel} from '../lib/catalog.mjs';
import {getModelParameters} from '../lib/model-parameters.mjs';
import {defaultFixtureForModel,frontendLanguagesForModel} from '../lib/benchmark-fixtures.mjs';
import {profiles, resolveLanguage, korean, japanese, ipa, makeDictionary, encode} from '../web/workers/melo-text.mjs';

test('MeloTTS locale registrations point to the selected graph, metadata and token inventory',()=>{
  for (const [language,[code]] of Object.entries(profiles)) {
    const id='melotts-onnx-'+code.split('_')[0], m=getModel(id);
    assert.deepEqual(frontendLanguagesForModel(id),[language]);
    assert.ok(defaultFixtureForModel(id));
    assert.ok(getModelParameters(id).parameterCount<1e9);
    for (const file of ['model.onnx','metadata.json','tokens.txt']) {
      const a=m.assets.find(x=>x.target==='models/melo/'+code+'-'+file);
      assert.ok(a.url.endsWith('/'+m.modelRevision+'/onnx_exports/'+code+'/'+file));
    }
    assert.deepEqual(m.backends,['cpu','webgpu']);
  }
});

test('MeloTTS uses longest Chinese match and retains blank, tone and boundary positions',()=>{
  const d=makeDictionary('海 h ai 3 3\n海鸥 h ai OO ou 3 3 1 1','zh-Hans');
  assert.deepEqual(d('海鸥。'),[['h',3],['ai',3],['OO',1],['ou',1],['.',0]]);
  assert.throws(()=>d('海洋'));
  const v=new Map([['_',0],['a',14]]);
  assert.deepEqual(encode([['a',9]],v,7),{ids:[0,0,0,14,0,0,0],tones:[0,7,0,9,0,7,0]});
  assert.throws(()=>encode([['missing',0]],v,0));
  assert.throws(()=>encode([['a',NaN]],v,0));
  assert.throws(()=>encode([],v,0));
});

test('MeloTTS keeps IPA accents and Japanese stop consonants',()=>{
  assert.deepEqual(ipa(' (en)ɡˈʌl(fr) ',13).map(([p])=>p),['ɡ','ˈ','ʌ','l','.']);
  const reader={read_layer1:()=>JSON.stringify({symbols:['<bos>','a','cl','t','a','<eos>']})};
  assert.deepEqual(japanese('あった。',reader).map(([p])=>p),['a','q','t','a','.']);
  assert.throws(()=>japanese('あ',{read_layer1:()=>'{"symbols":[]}'}));
});

test('Korean article normalizes numbers, initials and coda consonants',()=>{
  const input=readFileSync(new URL('../fixtures/ko-article-v1.txt',import.meta.url),'utf8');
  const output=korean(input).map(([p])=>p).join('');
  assert.match(output,/^[ᄀ-하-ᅵᆨᆫᆮᆯᆷᆸᆼ.,?!]+$/u);
  assert.match(output.normalize('NFC'),/삼만천사백/);
});

test('only the legacy full English ID can supply a missing locale',()=>{
  assert.equal(resolveLanguage({expected:'en',fixtureId:'english-20k-v1'}),'en');
  assert.equal(resolveLanguage({expected:'fr',language:'fr',fixtureId:'fr-article-v1'}),'fr');
  assert.throws(()=>resolveLanguage({expected:'en',fixtureId:'other'}));
  assert.throws(()=>resolveLanguage({expected:'ja',fixtureId:'english-20k-v1'}));
  assert.throws(()=>resolveLanguage({language:'ja',expected:'ko',fixtureId:'ja-article-v1'}));
});

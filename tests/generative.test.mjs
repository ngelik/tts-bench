import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync as read} from 'node:fs';
import {initializationMinutes} from '../lib/runner.mjs';
import {getModel} from '../lib/catalog.mjs';
import {getModelParameters} from '../lib/model-parameters.mjs';
import {frontendLanguagesForModel} from '../lib/benchmark-fixtures.mjs';
import {decodeFinite,blockCycles,finishClause,speechParts,plain,cangjie,kana,languages,f5Symbol} from '../web/workers/generative-text.mjs';

test('browser exports pin every model and speech component below the size limit',()=>{
  for(const id of ['chattts-int8','chatterbox-v3-q4','f5-tts-onnx']){
    const m=getModel(id),params=getModelParameters(id);
    assert(params.parameterCountUpperBound<1e9);
    assert.deepEqual(frontendLanguagesForModel(id),id==='chatterbox-v3-q4'?languages:['en','zh-Hans']);
    assert(m.assets.some(a=>a.kind==='model-weights'&&a.url.includes(m.modelRevision)));
    assert.equal(m.assets.some(a=>a.target.includes('implicit_watermarker_24000.onnx_data')),id==='chatterbox-v3-q4');
  }
});

test('reference audio is hash-bound to previously scored synthetic clips, scoped to the fixture language',()=>{
  const m=getModel('f5-tts-onnx');
  const entries=JSON.parse(read('audio/manifest.json')).entries;
  const references=m.assets.filter(a=>a.target.endsWith('.wav'));
  assert.equal(references.length,2);
  for(const a of references){
    const e=entries.find(x=>x.clip.path===a.sourcePath);
    assert.equal(e.clip.sha256,a.sha256);
    assert.deepEqual([e.language],a.fixtureLanguages);
    assert.equal(e.clip.sampleRate,24000);
  }
});

test('utterance splitting covers every registered input span in order',()=>{
  const reg=JSON.parse(read('fixtures/registry.json'));
  for(const language of languages){
    const f=reg.fixtures.find(f=>f.language===language);
    const t=read('fixtures/'+f.articleFile,'utf8');
    const {chunks}=JSON.parse(read('fixtures/'+f.chunksFile));
    for(const c of chunks){
      const source=t.slice(c.start,c.end);
      const parts=speechParts(source,language==='zh-Hans'?29:85);
      assert.equal(parts.join('').replace(/\s/g,''),source.replace(/\s/g,''));
      assert(parts.every(p=>p.length&&p.length<=88));
    }
  }
  assert.throws(()=>speechParts(' ',80));
});

test('Cangjie preserves homograph indices and rejects missing glyphs',()=>{
  const translate=cangjie(['日\ta','曰\ta','明\tab']);
  assert.equal(translate('日曰明。'),'[cj_a][cj_.][cj_a][cj_1][cj_.][cj_a][cj_b][cj_.]。');
  assert.throws(()=>translate('港'));
  const reader={read:()=>JSON.stringify({reading:'ミナト'})};
  assert.equal(plain(kana('港。',reader)),'みなと.');
  assert.throws(()=>kana('港',{read:()=>'{"error":"too long"}'}));
});

test('F5 Mandarin resolves absent neutral tones only for their source glyphs',()=>{
  assert.deepEqual(['个','桲','夫','：','；'].map((g,i)=>f5Symbol(g,['ge','po','fu','：','；'][i])),['ge4','po2','fu1',':','，']);
  assert.equal(f5Symbol('夫','fu2'),'fu2');
  assert.equal(f5Symbol('哥','ge'),'ge');
});

test('read Japanese numbers before applying Chatterbox utterance boundaries',()=>{
  const reader={read:text=>JSON.stringify({reading:text})};
  const source='テオが計画に北階段が含まれるか尋ねると、町が追加で26,000ドルを承認すれば';
  assert.match(speechParts(kana(source,reader),38).join(''),/二万六千/);
});

test('Chatterbox v2 closes clauses and suppresses previously emitted speech six-grams',()=>{
  assert.equal(finishClause('the harbor bell,'),'the harbor bell.');
  assert.equal(finishClause('あなたは？'),'あなたは?');
  assert.equal(finishClause('متى؟'),'متى؟');
  assert.equal(finishClause('A single word'),'A single word.');
  assert.throws(()=>finishClause(','));
  const logits=new Float32Array(8194).fill(1);
  blockCycles(logits,[1,2,3,4,5,6,1,2,3,4,5,7,1,2,3,4,5]);
  assert.equal(logits[6],-Infinity);
  assert.equal(logits[7],-Infinity);
  assert.equal(logits[5],1);
  assert.equal(logits[6562],1);
  const first=new Float32Array(8194).fill(1);
  blockCycles(first,[1,2,3,4,5]);
  assert(first.every(x=>x===1));
});

test('Chatterbox retries only non-finite decoder output, failing closed after three attempts',async()=>{
  let calls=0;
  const ok=Float32Array.of(0.25,-0.75);
  const wave=await decodeFinite(async()=>++calls===1?Float32Array.of(0,NaN):ok,2);
  assert.equal(calls,2);
  assert.equal(wave,ok);
  calls=0;
  await assert.rejects(decodeFinite(async()=>{calls++;return Float32Array.of(Infinity);},1),/three consecutive/);
  assert.equal(calls,3);
  await assert.rejects(decodeFinite(async()=>ok,3),/length/);
  await assert.rejects(decodeFinite(async()=>{throw Error('graph failure');},2),/graph failure/);
});

test('slow first-span probes have a separate limit from timed article initialization',()=>{
  for(const model of ['f5-tts-onnx','chatterbox-v3-q4']){
    assert.equal(initializationMinutes(model,true),60);
    assert.equal(initializationMinutes(model,false),20);
  }
  assert.equal(initializationMinutes('chattts-int8',true),20);
});

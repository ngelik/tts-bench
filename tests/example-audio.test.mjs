import test from 'node:test';
import assert from 'node:assert/strict';
import {checkExamples} from '../tools/example-audio.mjs';
import {sampleCoverage} from '../tools/check-model-samples.mjs';

test('Reverb short examples retain their own Chrome smoke receipts and cover seven languages',async()=>{
  const examples=await checkExamples();
  assert.deepEqual(examples.map(entry=>entry.language).sort(),['de','en','es-ES','fr','it','pl','pt-BR'].sort());
  for(const entry of examples){
    assert.equal(entry.model,'reverb-tts-int4');
    assert.equal(entry.backend,'webgpu');
    assert.equal(entry.clip.seconds,30);
    assert.equal(entry.sampleOnly,true);
    assert.equal(entry.matchesSelectedWarm,false);
    assert.match(entry.reportUrl,/\/audio\/receipts\//);
  }
});

test('sample coverage detects a missing measured row without accepting a score receipt as audio',()=>{
  const row=(sample)=>({id:'reverb-tts-int4',warm:{cpu:{status:'unavailable'},webgpu:{status:'measured',resultId:'score-1'}},
    playbackAudio:{cpu:null,webgpu:sample}});
  const data={models:[row(null)],byLanguage:{pl:{models:[row({resultId:'smoke-1',sampleOnly:true,clip:{seconds:30}})]}}};
  assert.deepEqual(sampleCoverage(data,'reverb-tts-int4').map(item=>[item.language,item.available,item.sampleKind]),
    [['en',false,'missing'],['pl',true,'separate smoke example']]);
});

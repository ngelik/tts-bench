import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateMingManifest, validateMingProgress, MING_EXPORT} from '../web/ming/contract.mjs';
import {validateComputeSpawn, SPAWN_COMPUTE} from '../web/liquid-cpu/compute-pool.mjs';
import {getModel} from '../lib/catalog.mjs';
import {MODEL_ID} from '../web/ming/config.mjs';
import {splitMingJapanesePhrases} from '../web/ming/japanese-phrases.mjs';
import {splitMingFrenchPhrases} from '../web/ming/french-phrases.mjs';

test('Ming accepts its format-1 parts and rejects unsafe paths and duplicate parts', () => {
  const model = getModel(MODEL_ID);
  const parts = model.assets.filter(a=>a.kind==='model-weights'||a.target.endsWith('/tokenizer.json')).map(a=>({
    file:a.target.split(model.modelRevision+'/')[1], bytes:a.bytes, blake3:'0'.repeat(64),
  }));
  const manifest = {format:1,model:{repo:MING_EXPORT.repo,revision:MING_EXPORT.revision,profile:'mix'},parts};
  assert.equal(validateMingManifest(manifest),true);
  assert.throws(()=>validateMingManifest({...manifest,format:2}));
  assert.throws(()=>validateMingManifest({...manifest,parts:[...parts.slice(1),parts[1]]}));
  assert.throws(()=>validateMingManifest({...manifest,parts:[{...parts[0],file:'../outside'},...parts.slice(1)]}));
});
test('Ming rejects frame caps and preserves ordered multi-fragment output', () => {
  const f = (fragment,frame,done=false)=>({fragment,fragments:2,frame,done});
  const check = (event,previous)=>validateMingProgress(event,{fragments:2,previous,maxFrames:3});
  const start=check(f(0,0),null);
  const next=check(f(0,1),start);
  assert.throws(()=>check(f(0,2),next),/budget/);
  assert.throws(()=>check(f(1,1),next),/reordered/);
  assert.equal(check(f(1,0,true),next).done,true);
});
test('Ming Japanese phrase requests reconstruct all 38 registered source spans', () => {
  const article = readFileSync(new URL('../fixtures/ja-article-v1.txt', import.meta.url), 'utf8');
  const {chunks} = JSON.parse(readFileSync(new URL('../fixtures/ja-article-v1.chunks.json', import.meta.url), 'utf8'));
  assert.equal(chunks.length, 38);
  for (const {start, end} of chunks) {
    const span = article.slice(start, end);
    const phrases = splitMingJapanesePhrases(span);
    assert.equal(phrases.join(''), span);
    assert.ok(phrases.every(phrase => /[\p{L}\p{N}]/u.test(phrase) && phrase.trim().length <= 40));
  }
  assert.deepEqual(splitMingJapanesePhrases('「話す。」\n次の行、声。  '), ['「話す。」\n', '次の行、', '声。  ']);
});
test('Ming French phrase requests preserve commas in numbers and reconstruct all 108 source spans', () => {
  const article = readFileSync(new URL('../fixtures/fr-article-v1.txt', import.meta.url), 'utf8');
  const {chunks} = JSON.parse(readFileSync(new URL('../fixtures/fr-article-v1.chunks.json', import.meta.url), 'utf8'));
  assert.equal(chunks.length, 108);
  for (const {start, end} of chunks) {
    const span = article.slice(start, end);
    const phrases = splitMingFrenchPhrases(span);
    assert.equal(phrases.join(''), span);
    assert.ok(phrases.every(phrase => /[\p{L}\p{N}]/u.test(phrase) && phrase.trim().split(/\s+/u).length <= 24));
  }
  const phrases = splitMingFrenchPhrases('Il paie 43,75 dollars, puis signe. « Merci ! »');
  assert.ok(phrases[0].includes('43,75 dollars,'));
  assert.ok(phrases.length > 1);
});
test('Ming Rayon pool accepts its pinned entry without changing Liquid defaults', () => {
  const root='https://example.test/runtimes/ming-fusor/archived/engine/dist/';
  const msg={type:SPAWN_COMPUTE,count:6,module:{},memory:{},receiver:1,port:{postMessage(){}},
    url:root+'web-threaded-relaxed/snippets/wasm-bindgen-rayon-38edf6e439f6d70d/src/workerHelpers.no-bundler.js',
    mainJS:root+'web-threaded-relaxed/ming_runtime.js'};
  assert.equal(validateComputeSpawn(msg,{runtimeRoot:root,threads:6,glueName:'ming_runtime.js'}).mainJS,msg.mainJS);
  assert.throws(()=>validateComputeSpawn(msg,{runtimeRoot:root,threads:6}));
});

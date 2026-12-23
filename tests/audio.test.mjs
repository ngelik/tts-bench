import { miniVoices } from '../web/workers/neutts-mini-profile.mjs';
import test from 'node:test';import assert from 'node:assert/strict';import {wavInfo,makeClip,MAX_CLIP_BYTES,verifyFullAudioReference} from '../tools/audio.mjs';
function wave(seconds=31,rate=8000){const b=Buffer.alloc(44+rate*seconds*2);b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(b.length-44,40);for(let i=44;i<b.length;i+=2)b.writeInt16LE((i%100)-50,i);return b;}
test('listening excerpt preserves exact initial PCM and caps duration at 30 seconds',()=>{const source=wave(),clip=makeClip(source);assert.equal(wavInfo(clip).seconds,30);assert.deepEqual(clip.subarray(44),source.subarray(44,44+8000*30*2));assert.equal(wavInfo(source).seconds,31);assert.equal(wavInfo(makeClip(wave(2))).seconds,2);});
test('malformed or non-PCM16 recording is never accepted as a listening sample',()=>{for(const change of [b=>b.writeUInt16LE(3,20),b=>b.writeUInt32LE(1,40),b=>b.writeUInt32LE(123,4),b=>b.writeUInt16LE(2,22)]){const b=wave();change(b);assert.throws(()=>wavInfo(b));}});

import {verifyAudioAttribution,verifyAudioLanguage} from '../tools/audio.mjs';import {readFile} from 'node:fs/promises';import {getModel} from '../lib/catalog.mjs';
test('audio source terms, attribution and evidence links cannot be relabelled',async()=>{const m=JSON.parse(await readFile('audio/manifest.json'));const good=m.entries[0];assert.doesNotThrow(()=>verifyAudioAttribution(good));for(const changes of [{modelTerms:'MIT'},{attribution:'Unattributed'},{sourceUrls:['https://example.com/']}])assert.throws(()=>verifyAudioAttribution({...good,...changes}));});
test('Silencio-2 audio attribution preserves model, fine-tune, dataset and bundled voice credits',()=>{const model=getModel('silencio-2');const entry={model:'silencio-2',modelTerms:model.license.model,sourceUrls:model.support.sources,attribution:'Silencio-2 by BlueRose Labs; model and converted graphs CC-BY-4.0. Fine-tuned from Kyutai Pocket TTS with Basis Global Emotions data; bundled synthetic voice 260. Noncommercial benchmark evaluation.'};assert.doesNotThrow(()=>verifyAudioAttribution(entry));assert.throws(()=>verifyAudioAttribution({...entry,attribution:model.displayName}));});
test('Tui Voice Malayalam audio credits preserve both source licenses', () => {
  const model = getModel('tui-voice-mini-ml');
  const entry = {
    model: model.id,
    modelTerms: model.license.model,
    sourceUrls: model.support.sources,
    attribution: [
      'AI-generated Malayalam benchmark narration from Cyrax321’s Apache-2.0 Tui Voice Mini checkpoint,',
      'using the fixed F2 voice (AI4Bharat Rasa Malayalam Female).',
      'The model card credits AI4Bharat Rasa, by Praveen Srinivasa Varadhan, Ashwin Sankar, Giri Raju,',
      'and Mitesh M. Khapra (CC BY 4.0), as training data and Muhammed Nazeem’s Tiny Voca architecture.',
    ].join(' '),
  };
  assert.doesNotThrow(() => verifyAudioAttribution(entry));
  assert.ok(entry.sourceUrls.some(url => url.endsWith('ai4bharat/Rasa/tree/632f55c7ac590219d41cd7adffce5b440e4604f5')));
  const relabeled = entry.attribution.replace('CC BY 4.0', 'Apache-2.0');
  assert.throws(() => verifyAudioAttribution({ ...entry, attribution: relabeled }));
});

test('30-second high sample rate clips fit publication bounds without resampling',()=>{for(const rate of [44100,48000]){const source=wave(31,rate),clip=makeClip(source),w=wavInfo(clip);assert.equal(w.sampleRate,rate);assert.equal(w.seconds,30);assert.ok(clip.length<=MAX_CLIP_BYTES);assert.deepEqual(clip.subarray(44),source.subarray(44,44+rate*30*2));}});

test('recording language binds to the actual fixture with legacy English compatibility',()=>{
 const english={fixture:{id:'english-20k-v1'}},ukrainian={fixture:{id:'uk-article-v1',language:'uk'}};
 assert.doesNotThrow(()=>verifyAudioLanguage({language:'en'},english));
 assert.doesNotThrow(()=>verifyAudioLanguage({language:'uk'},ukrainian));
 assert.throws(()=>verifyAudioLanguage({language:'en'},ukrainian),/language/);
 assert.throws(()=>verifyAudioLanguage({language:'uk'},english),/language/);
 assert.throws(()=>verifyAudioLanguage({language:'uk'},{fixture:{id:'uk-article-v1'}}),/explicit language/);
 assert.throws(()=>verifyAudioLanguage({language:'en'},{fixture:{id:'unregistered-text'}}),/explicit language/);
 assert.throws(()=>verifyAudioLanguage({language:'uk'},{fixture:{id:'unregistered-text',language:'uk'}}),/unknown fixture/);
 assert.throws(()=>verifyAudioLanguage({language:'uk'},{fixture:{id:'english-20k-v1',language:'uk'}}),/mismatch/);
});

test('clip-only full audio metadata keeps the scored source digest without publishing a full URL',()=>{
 const key='run-id--apptor-tiny-tts--cpu',full={sha256:'a'.repeat(64),bytes:62179244,url:null};
 assert.doesNotThrow(()=>verifyFullAudioReference(full,key));
 assert.doesNotThrow(()=>verifyFullAudioReference({sha256:full.sha256,bytes:full.bytes},key));
 assert.doesNotThrow(()=>verifyFullAudioReference({...full,url:`https://github.com/ngelik/tts-bench/releases/download/benchmark-audio-v1/${key}-full.wav`},key));
 assert.throws(()=>verifyFullAudioReference({...full,url:'https://example.com/full.wav'},key),/Unexpected/);
 assert.throws(()=>verifyFullAudioReference({...full,sha256:'bad'},key),/digest or size/);
 assert.throws(()=>verifyFullAudioReference({...full,bytes:0},key),/digest or size/);
});
test('NeuTTS examples retain each scored CPU language, voice and clip-only notice', async () => {
  const {entries} = JSON.parse(await readFile('audio/manifest.json'));
  for (const [model, language, voice] of [
    ['neutts-nano-q4', 'en', 'Dave'],
    ['neutts-air-q4', 'en', 'Dave'],
    ['neutts-2e-local-q8', 'en', 'Emily'],
    ['neutts-nano-french-q8', 'fr', 'Juliette'],
    ['neutts-nano-german-q8', 'de', 'Greta'],
    ['neutts-nano-spanish-q8', 'es-ES', 'Mateo'],
    ...Object.entries(miniVoices).map(([language, voice]) => ['neutts-mini-1', language, voice]),
  ]) {
    const sample = entries.find(e => e.model === model && e.language === language && e.backend === 'cpu' && e.voice === voice);
    assert.ok(sample, `Missing ${model} example for ${voice}`);
    assert.equal(sample.clip.seconds, 30);
    assert.equal(sample.full.url, null);
    assert.match(sample.attribution, /Neuphonic/);
    assert.ok(sample.attribution.includes(voice));
    assert.match(sample.playbackNotice, /Synthetic speech/);
    verifyAudioAttribution(sample);
    assert.throws(() => verifyAudioAttribution({...sample, playbackNotice: undefined}), /playback terms/);
  }
});

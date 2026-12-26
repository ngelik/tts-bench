import { fetchModelAsset } from '../cache-model-asset.mjs';
import { dispatchProbe, hardwareGpu } from './gpu-probe.mjs';
import { makeDictionary, profiles, korean, japanese, ipa, encode } from './melo-text.mjs';

const revision = '7a50512ba14a067701943e18b6636a6a18e7c69a';
const runtime = '/runtimes/onnxruntime-web/1.23.2/';
let ort, session, reader, phones, vocab, tone, sid;

async function espeak(language) {
  const base = '/runtimes/espeak-ng/npm-1.0.2/';
  const { default: factory } = await import(base+'espeak-ng.js');
  const wasm = await WebAssembly.compileStreaming(fetch(base+'espeak-ng.wasm'));
  return async text => {
    const voice = language === 'fr' ? 'fr-fr' : 'es';
    const instance = await factory({
      arguments: ['--phonout','out','-q','--ipa','-v',voice,text],
      instantiateWasm(imports,receive) {
        const module = new WebAssembly.Instance(wasm,imports);
        receive(module,wasm);
        return module.exports;
      }, print(){}, printErr(){},
    });
    return ipa(instance.FS.readFile('out',{encoding:'utf8'}), tone);
  };
}

async function generate({text,id}, firstPcm) {
  const numbers = values => new ort.Tensor('int64',BigInt64Array.from(values,BigInt),[1,values.length]);
  const integer = value => new ort.Tensor('int64',BigInt64Array.of(BigInt(value)),[1]);
  const scalar = value => new ort.Tensor('float32',Float32Array.of(value),[1]);
  const parts = [];
  const source = await phones(text);
  // Keep graph attention and waveform memory bounded for long CJK spans.
  for (let start=0; start<source.length;) {
    let stop = Math.min(start+155,source.length);
    if (stop<source.length) {
      const pause = source.slice(start,stop).findLastIndex(([p])=>['.',',','?','!'].includes(p));
      if (pause>=55) stop = start+pause+1;
    }
    const encoded = encode(source.slice(start,stop), vocab, tone);
    const inputs = { x:numbers(encoded.ids), x_lengths:integer(encoded.ids.length), tones:numbers(encoded.tones),
      sid:integer(sid), noise_scale:scalar(0.667), noise_scale_w:scalar(0.8), length_scale:scalar(1) };
    let outputs;
    try {
      outputs = await session.run(inputs);
      const pcm = Float32Array.from(outputs.y.data);
      if (!pcm.length) throw Error('Empty MeloTTS output');
      parts.push(pcm);
      if (parts.length===1) firstPcm?.();
    } finally {
      for (const t of Object.values(inputs)) t.dispose();
      for (const t of Object.values(outputs ?? {})) t.dispose();
    }
    start = stop;
  }
  if (!parts.length) throw Error('Empty MeloTTS span');
  return {parts, sampleRate:44100, completedChunkId:id};
}

async function initialize({language, expected, backend, probe, probeText}) {
  if (language!==expected || !Object.hasOwn(profiles,language)) throw Error('Unexpected MeloTTS language');
  const [code,offset,speaker,label] = profiles[language];
  tone=offset;
  sid=speaker;
  const gpuMode=backend==='webgpu';
  const executionProviders=gpuMode ? ['webgpu','wasm'] : ['wasm'];
  const frontend = {en:'English v2 lexicon', 'zh-Hans':'Mandarin longest lexicon match',
    ja:'chibi-yomi INT4, flat tone',ko:'Hangul NFD with coda reduction',
    fr:'eSpeak NG fr-fr IPA','es-ES':'eSpeak NG es IPA'}[language];
  const info={voice:label+' #'+sid, precision:'FP32', settings:{language, speakerId:sid, sampleRate:44100, threads:4,
    frontend, executionProviders, runtimeRelease:'onnxruntime-web@1.23.2', noiseScale:0.667, noiseScaleW:0.8, lengthScale:1,
    maxPhones:155, bert:'Zero embeddings in MiaoMint export', noise:'Graph samples internal noise without seed input'}};
  const unsupported=reason=>({...info,status:'unsupported',reason,backendEffective:'none',capability:{gpuDispatchVerified:false,description:reason}});
  const gpu=gpuMode ? await hardwareGpu() : null;
  if (gpuMode&&!gpu) return unsupported('No hardware WebGPU adapter');
  const asset=f=>fetchModelAsset('/models/melo/'+code+'-'+f,revision);
  const metadata=await (await asset('metadata.json')).json();
  if (metadata.sample_rate!==44100 || metadata.speaker_id!==sid || metadata.tone_start!==tone ||
      metadata.language_code!==code.split('_')[0]) throw Error('Wrong MeloTTS metadata');
  vocab=new Map((await (await asset('tokens.txt')).text()).trim().split('\n').map(row=>{
    const [symbol,index]=row.split(' ');
    return [symbol,Number(index)];
  }));
  if (language==='ja') {
    const {load}=await import('/runtimes/chibi-runtime/0.6.0/js/yomi.mjs');
    reader=await load('chibi-yomi',{base:'/models/chibi-tts-int4'});
    phones=text=>japanese(text,reader);
  } else if (language==='ko') phones=korean;
  else if (language==='fr'||language==='es-ES') phones=await espeak(language);
  else phones=makeDictionary(await (await asset('lexicon.txt')).text(),language);
  ort=await import(runtime+(gpuMode?'ort.webgpu.min.mjs':'ort.wasm.min.mjs'));
  ort.env.wasm.numThreads=4;
  ort.env.wasm.proxy=false;
  session=await ort.InferenceSession.create(await (await asset('model.onnx')).arrayBuffer(),{executionProviders});
  let count=0;
  if (gpuMode) {
    const device=await ort.env.webgpu.device;
    if (device?.adapterInfo?.isFallbackAdapter || ort.env.webgpu.adapter?.info?.isFallbackAdapter) return unsupported('Software adapter');
  }
  if (probe) {
    const hook=gpuMode?dispatchProbe():null;
    try {
      const {parts}=await generate({id:0,text:probeText});
      if (!parts.every(p=>p.every(Number.isFinite)&&p.some(x=>x!==0))) throw Error('Invalid MeloTTS probe PCM');
    } finally {count=hook?.stop()??0;}
    if (gpuMode&&!count) return unsupported('No WebGPU dispatch during speech');
  }
  return {...info,status:'measured',backendEffective:gpuMode?'webgpu+wasm':'cpu/wasm',gpu,
    capability:{gpuDispatchVerified:gpuMode?count>0:null,description:gpuMode?
      count+' WebGPU dispatches during probe with WASM operators and CPU frontend.':'Four-thread ORT WebAssembly with local frontend.'}};
}

self.addEventListener('message',async ({data})=>{
  try {
    let value;
    if (data.action==='initialize') value=await initialize(data.options);
    else if (data.action==='generate') value=await generate(data.chunk,()=>self.postMessage({id:data.id,event:'first-pcm'}));
    else if (data.action==='dispose') { await session?.release(); reader?.free(); }
    else throw Error('Invalid MeloTTS worker action');
    self.postMessage({id:data.id,value},value?.parts?.map(p=>p.buffer)??[]);
  } catch(e) {self.postMessage({id:data.id,error:String(e?.message??e)});}
});

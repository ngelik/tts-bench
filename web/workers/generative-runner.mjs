import {fetchModelAsset} from '../cache-model-asset.mjs';
import {hardwareGpu,dispatchProbe} from './gpu-probe.mjs';

const runtime='/runtimes/onnxruntime-web/1.23.2/';
export function serveSpeech(profile) {
  let engine;
  async function generate({id,text},notify) {
    const parts=[];
    for(const piece of engine.split(text)) {
      const pcm=await engine.utterance(piece);
      if(!(pcm instanceof Float32Array)||!pcm.length) throw Error('Missing speech for '+id);
      if(!parts.length)notify?.();
      parts.push(pcm);
    }
    if(!parts.length) throw Error('No speech for '+id);
    return {parts,completedChunkId:id,sampleRate:24000};
  }
  async function initialize({backend,fixtureId,language,probe,probeText}) {
    language??=fixtureId==='english-20k-v1'?'en':undefined;
    if (!profile.languages.includes(language)) throw Error('Unsupported '+profile.name+' locale '+language);
    const onGpu=backend==='webgpu';
    const executionProviders=onGpu?['webgpu','wasm']:['wasm'];
    const info={voice:profile.voice(language),precision:profile.precision,settings:{language,sampleRate:24000,threads:4,
      executionProviders,runtimeRelease:'onnxruntime-web@1.23.2',...profile.settings(language)}};
    const unsupported=reason=>({...info,status:'unsupported',reason,backendEffective:'none',capability:{gpuDispatchVerified:false,description:reason}});
    const gpu=onGpu?await hardwareGpu():null;
    if(onGpu&&!gpu)return unsupported('Hardware WebGPU unavailable');
    if(profile.fp16 && onGpu && !(await navigator.gpu.requestAdapter())?.features.has('shader-f16'))return unsupported('Hardware shader-f16 unavailable');
    const ort=await import(runtime+(onGpu?'ort.webgpu.min.mjs':'ort.wasm.min.mjs'));
    ort.env.wasm.numThreads=4;
    ort.env.wasm.proxy=false;
    engine=await profile.open({ort,language,executionProviders,read:path=>fetchModelAsset(path,profile.revision,{bufferBeforeCache:path.endsWith('.onnx_data')})});
    if(onGpu){
      const device=await ort.env.webgpu.device;
      if(device?.adapterInfo?.isFallbackAdapter||ort.env.webgpu.adapter?.info?.isFallbackAdapter)return unsupported('Software adapter');
    }
    let count=0;
    if(probe) {
      const hook=onGpu?dispatchProbe():null;
      try {
        const {parts}=await generate({id:0,text:probeText});
        if(!parts.every(p=>p.every(Number.isFinite)&&p.some(x=>x!==0)))throw Error('Invalid probe waveform');
      } finally {count=hook?.stop()??0;}
      if(onGpu&&!count)return unsupported('No WebGPU dispatch during probe');
    }
    return {...info,gpu,status:'measured',backendEffective:onGpu?'webgpu+wasm':'cpu/wasm',
      capability:{gpuDispatchVerified:onGpu?count>0:null,description:onGpu?
        count+' probe dispatches, mixed WebGPU and WASM with browser-side preprocessing and PCM readback.':
        'Four-thread WASM, local browser preprocessing and PCM readback.'}};
  }
  self.addEventListener('message',async({data})=>{
    try{
      let value;
      if(data.action==='initialize')value=await initialize(data.options);
      else if(data.action==='generate')value=await generate(data.chunk,()=>self.postMessage({id:data.id,event:'first-pcm'}));
      else if(data.action==='dispose')await engine?.dispose();
      else throw Error('Unknown speech worker action');
      self.postMessage({id:data.id,value},value?.parts?.map(p=>p.buffer)??[]);
    }catch(e){ self.postMessage({id:data.id,error:String(e?.message??e)}); }
  });
}

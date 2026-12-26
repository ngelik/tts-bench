import {inverseStft} from '../supratts/fft.mjs';
import {Tokenizer} from '/runtimes/tokenizers/0.1.3/tokenizers.mjs';

const base='/models/xhxiehuan/chattts-int8/';
export async function chatModel(ort,executionProviders,read=async path=>fetch(path)) {
  const asset=f=>read(base+f);
  const json=async f=>(await asset(f)).json();
  const tokenizer=new Tokenizer(await json('tokenizer.json'),await json('tokenizer_config.json'));
  const speaker=new Float32Array(await (await asset('default_speaker.bin')).arrayBuffer());
  const length=Math.hypot(...speaker);
  if (!Number.isFinite(length)||length<=0||speaker.length!==768) throw Error('Invalid ChatTTS default speaker');
  const open=async name=>ort.InferenceSession.create(await (await asset(name+'.int8.onnx')).arrayBuffer(),{executionProviders});
  const pre=await open('gpt_prefill'),step=await open('gpt_decode'),decoder=await open('decoder'),vocos=await open('vocos');
  const ids=(data,dims=[1,data.length])=>new ort.Tensor('int64',BigInt64Array.from(data,BigInt),dims);
  const floats=(data,dims)=>new ort.Tensor('float32',data,dims);
  const clear=o=>Object.values(o).forEach(t=>t.dispose());
  async function run(session,inputs){
    try{return await session.run(inputs);}finally{clear(inputs);}
  }
  function textIds(text) {
    const encoded=tokenizer.encode('[Stts][spk_emb][speed_5]'+text+'[Ptts]',{add_special_tokens:false}).ids;
    if(encoded.includes(100)||encoded[1]!==21143||encoded.at(-1)!==21132)throw Error('Unrecognized ChatTTS text: '+text.slice(0,65));
    return encoded;
  }
  async function utterance(text){
    const prompt=textIds(text),n=prompt.length;
    const causal=new Float32Array(n*n);
    for(let i=0;i<n;i++)causal.fill(-1e4,i*n+i+1,(i+1)*n);
    let y=await run(pre,{
      input_ids:ids(prompt),position_ids:ids(prompt.map((_,i)=>i)),attention_mask:floats(causal,[1,1,n,n]),
      spk_emb:floats(speaker.map(x=>x/length),[1,768]),spk_pos:ids([1],[1]),last_pos:ids([n-1],[1]),
    });
    const limit=512-n,cache={},features=[],history=[];
    let seed=42;
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    for(let k=0;k<limit;k++){
      const p=n+k,values=y.logits.data;
      const vq=[];
      for(let i=0;i<4;i++){
        const scores=Array.from({length:626},(_,j)=>{
          let x=values[4*j+i];
          if(history.slice(-16).some(row=>row[i]===j))x*=x>=0?1/1.05:1.05;
          return [j,x];
        }).sort((a,b)=>b[1]-a[1]).slice(0,20);
        if(!Number.isFinite(scores[0][1]))throw Error('Invalid ChatTTS logits');
        const weights=scores.map(([,x])=>Math.exp((x-scores[0][1])/.3));
        let sample=random()*weights.reduce((a,b)=>a+b,0),j=0;
        while(j<weights.length-1&&(sample-=weights[j])>0)j++;
        vq.push(scores[j][0]);
      }
      if(vq.includes(625)){ clear(y); break; }
      history.push(vq);
      features.push(Float32Array.from(y.hidden.data));
      const feeds={vq_ids:ids(vq,[1,1,4]),position_ids:ids([p]),attention_mask:floats(new Float32Array(p+1),[1,1,1,p+1])};
      for(const name of step.inputNames.slice(3)){
        const key=name.slice(8);
        const array=cache[key]??=new Float32Array(512*768);
        array.set(y[(k?'new_':'past_')+key].data,k?(p-1)*768:0);
        feeds[name]=floats(array.subarray(0,p*768),[1,p,12,64]);
      }
      clear(y);
      y=await run(step,feeds);
    }
    const frameCount=features.length;
    if(frameCount<3||frameCount>=limit)throw Error('Invalid ChatTTS stop at '+frameCount+' for '+text.slice(0,64));
    const hidden=new Float32Array(frameCount*768);
    features.forEach((row,j)=>row.forEach((x,i)=>{hidden[i*frameCount+j]=x;}));
    const mel=await run(decoder,{dvae_input:floats(hidden,[1,768,frameCount])});
    const v=await run(vocos,mel);
    try{
      const mag=v.mag.data,re=v.x.data,im=v.y.data;
      const complex=new Float32Array(mag.length*2);
      for(let i=0;i<mag.length;i++){complex[2*i]=mag[i]*re[i];complex[2*i+1]=mag[i]*im[i];}
      return inverseStft(complex,v.mag.dims[2]);
    }finally{clear(v);}
  }
  return {utterance,textIds,async dispose(){for(const s of [pre,step,decoder,vocos])await s.release();}};
}

import {serveSpeech} from './generative-runner.mjs';
import {speechParts,plain} from './generative-text.mjs';

serveSpeech({
  name:'ChatTTS',languages:['en','zh-Hans'],revision:'f5172704b11e0861b02833904720fd01d259ee3e',
  voice:()=>'LiveBabel bundled speaker',precision:'INT8 ONNX with FP32 hidden states',
  settings:language=>({temperature:0.3,topK:20,seed:42,repetitionPenalty:1.05,speed:5,refinement:false,
    maxCharacters:language==='en'?85:31,frontend:'2Noise WordPiece with direct speech prompts',waveform:'Vocos 1024 point centered Hann, hop 256'}),
  async open({ort,executionProviders,read,language}){
    const engine=await chatModel(ort,executionProviders,read);
    return {...engine,split:text=>speechParts(plain(language==='zh-Hans'?text.replaceAll('榅桲','温坡'):text),language==='en'?85:31)};
  },
});

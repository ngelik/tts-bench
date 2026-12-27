import {Tokenizer} from '/runtimes/tokenizers/0.1.3/tokenizers.mjs';
import {serveSpeech} from './generative-runner.mjs';
import {decodeFinite, blockCycles, finishClause, speechParts, kana, languages, cangjie} from './generative-text.mjs';

const root='/models/chatterbox-v3/';
const revision='33e0ac0f367f1d4ad4313ff4e14b20d58b277483';
const limits={'zh-Hans':29,ja:38,ko:48,he:74,ar:76,hi:75};
const tag=lang=>lang==='nb'?'no':lang.split('-')[0];

async function open({ort,language,executionProviders,read}) {
  const json=async f=>(await read(root+f)).json();
  const tokenizer=new Tokenizer(await json('tokenizer.json'),await json('tokenizer_config.json'));
  const chinese=language==='zh-Hans'?cangjie(await json('Cangjie5_TC.json')):null;
  let reader;
  if(language==='ja'){
    const {load}=await import('/runtimes/chibi-runtime/0.6.0/js/yomi.mjs');
    reader=await load('chibi-yomi',{base:'/models/chibi-tts-int4'});
  }
  const b=await(await read(root+'default_speaker.safetensors')).arrayBuffer();
  const start=8+Number(new DataView(b).getBigUint64(0,true));
  const header=JSON.parse(new TextDecoder().decode(b.slice(8,start)));
  const speaker=k=>{
    const {shape,dtype,data_offsets:[i,j]}=header[k];
    const bytes=b.slice(start+i,start+j);
    if(dtype==='I64')return new ort.Tensor('int64',new BigInt64Array(bytes),shape);
    if(dtype!=='F32')throw Error('Unexpected built-in conditioning type');
    return new ort.Tensor('float32',new Float32Array(bytes),shape);
  };
  const sessions=[];
  async function graph(name,providers=['wasm']){
    const path=name+'.onnx_data';
    const model=await read(root+'onnx/'+name+'.onnx');
    const weights=await read(root+'onnx/'+path);
    const s=await ort.InferenceSession.create(await model.arrayBuffer(),{executionProviders:providers,
      externalData:[{path,data:new Uint8Array(await weights.arrayBuffer())}]});
    sessions.push(s);
    return s;
  }
  const embed=await graph('embed_tokens');
  const lm=await graph('language_model_q4f16',executionProviders);
  const dec=await graph('conditional_decoder');
  const mark=await graph('implicit_watermarker_24000');
  const ids=x=>new ort.Tensor('int64',BigInt64Array.from(x,BigInt),[1,x.length]);
  const release=o=>Object.values(o).forEach(v=>v.dispose());

  function encode(input) {
    const text=finishClause(input).toLowerCase().normalize('NFKD');
    const normalized=chinese?chinese(text):text;
    const prompt='['+tag(language)+']'+normalized;
    const tokens=tokenizer.encode(prompt).ids;
    if(tokens.includes(1)||tokens[0]!==6563||tokens.at(-1)!==6561||tokens.length>400)
      throw Error('Unexpected Chatterbox tokenization for '+input.slice(0,65));
    return tokens;
  }

  async function predict(tokens) {
    let inputs=tokens,total=0;
    const kv={},generated=[];
    const exaggeration=new ort.Tensor('float32',Float32Array.of(.5),[1]);
    for(const n of lm.inputNames.slice(2))kv[n]=new ort.Tensor('float16',new Uint16Array(0),[1,16,0,64]);
    try {
      for(let i=0;i<600;i++){
        let pos=0;
        const f={input_ids:ids(inputs),position_ids:ids(i?[i]:inputs.map(v=>v>=6561?0:pos++)),exaggeration};
        let {inputs_embeds:x}=await embed.run(f);
        f.input_ids.dispose();f.position_ids.dispose();
        if(!i){
          const a=speaker('audio_features'),z=new Float32Array(a.data.length+x.data.length);
          z.set(a.data);z.set(x.data,a.data.length);x.dispose();a.dispose();
          x=new ort.Tensor('float32',z,[1,z.length/1024,1024]);
        }
        total+=x.dims[1];
        const mask=ids(new Array(total).fill(1));
        const {logits,...outputs}=await lm.run({attention_mask:mask,inputs_embeds:x,...kv});
        mask.dispose();x.dispose();release(kv);
        for(const [k,v] of Object.entries(outputs))kv[k.replace('present.','past_key_values.')]=v;
        const scores=logits.data.slice(-8194);
        logits.dispose();
        for(const id of new Set(generated))scores[id]*=scores[id]>0?1/1.2:1.2;
        blockCycles(scores,generated);
        let best=-Infinity,pick=-1;
        for(let j=0;j<=6562;j++)if(j!==6561&&scores[j]>best){best=scores[j];pick=j;}
        if(pick<0||!Number.isFinite(best))throw Error('Invalid Chatterbox logits');
        if(pick===6562){
          if(generated.length<3)throw Error('Premature Chatterbox stop');
          return generated;
        }
        generated.push(pick);
        inputs=[pick];
      }
      return null;
    } finally {release(kv);exaggeration.dispose();}
  }

  async function utterance(input,canSplit=true){
    const generated=await predict(encode(input));
    if(!generated){
      if(!canSplit||input.length<12)throw Error('Chatterbox speech token limit reached for '+input.slice(0,64));
      const halves=speechParts(input,Math.ceil(input.length/2));
      if(halves.length<2)throw Error('Chatterbox cannot subdivide input');
      const parts=[];
      for(const piece of halves)parts.push(await utterance(piece,false));
      const audio=new Float32Array(parts.reduce((n,p)=>n+p.length,0));
      let offset=0;
      for(const p of parts){audio.set(p,offset);offset+=p.length;}
      return audio;
    }
    const length=(generated.length-1)*960;
    return decodeFinite(async()=>{
      const a=speaker('audio_tokens');
      const feeds={speech_tokens:ids([...a.data,...generated,4299,4299,4299]),
        speaker_embeddings:speaker('speaker_embeddings'),speaker_features:speaker('speaker_features')};
      a.dispose();
      let audio;
      try{
        const {waveform:w}=await dec.run(feeds);
        try{audio=w.data.slice(0,length);}finally{w.dispose();}
      }finally{release(feeds);}
      if(audio.length!==length)throw Error('Short Chatterbox decode');
      if(!audio.every(Number.isFinite))return audio;
      const audio_values=new ort.Tensor('float32',audio,[1,length]);
      try{
        const {watermarked_audio_values:out}=await mark.run({audio_values});
        try{return Float32Array.from(out.data);}finally{out.dispose();}
      }finally{audio_values.dispose();}
    },length);
  }
  return {split:text=>speechParts(reader?kana(text,reader):text,limits[language]??100),utterance,
    async dispose(){reader?.free();for(const session of sessions)await session.release();}};
}

serveSpeech({name:'Chatterbox V3',revision,languages,fp16:true,voice:()=>'Resemble built-in V3',
  precision:'INT4 T3 with FP16 compute, FP32 S3Gen and Perth',
  settings:language=>({waveformPolicy:'v3: up to three timed decodes of identical tokens only for non-finite PCM',
    decoding:'Greedy v2, terminal punctuation and speech vocabulary mask',
    noRepeatNgramSize:6,onTokenLimit:'One timed subdivision at half width for inputs of 12 or more characters',
    repetitionPenalty:1.2,exaggeration:0.5,
    languageId:tag(language),maxCharacters:limits[language]??100,maxTokens:600,watermark:'Perth 24 kHz on every utterance',
    frontend:'Lowercase NFKD, Cangjie for Mandarin and chibi-yomi kana for Japanese. No optional stress or diacritization.',
    providerScope:'Provider selection applies to T3. Embedding, conditional decoder and watermark use WASM.'}),
  open});

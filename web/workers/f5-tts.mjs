import {serveSpeech} from './generative-runner.mjs';
import {speechParts,f5Symbol} from './generative-text.mjs';

const root='/models/creativehub008/';
const refs={
  en:{seconds:4,voice:'Tiny Voca English a000',text:'The first sound Mara Venn heard on Gull Point was not the sea. '},
  'zh-Hans':{seconds:4.84,voice:'Tiny Voca Mandarin ZH_F1',text:'玛拉·文在海鸥角最先听到的不是海浪，而是港口那口老钟。'}
};

async function pinyin(read) {
  const base='/runtimes/pyodide/0.26.4/';
  await import(base+'pyodide.js');
  const py=await globalThis.loadPyodide({indexURL:new URL(base,self.location.href).href});
  const wheel=await read('/models/tiny-voca-zh-xiaoliukuailiu/f1f361831f4be8eab78ecec72991d92081752640/pypinyin-0.55.0-py2.py3-none-any.whl');
  py.unpackArchive(new Uint8Array(await wheel.arrayBuffer()),'zip',{extractDir:'/mandarin'});
  py.runPython(`
import json, sys
sys.path.insert(0, '/mandarin')
from pypinyin import lazy_pinyin, Style
def convert(text):
    return json.dumps(lazy_pinyin(text,style=Style.TONE3,tone_sandhi=True,errors=lambda t:list(t)))
`);
  return py.globals.get('convert');
}

async function open({ort,read,executionProviders,language}) {
  const ref=refs[language];
  const encodeChinese=language==='en'?null:await pinyin(read);
  const vocab=new Map((await (await read(root+'vocab.txt')).text()).split(/\r?\n/).map((v,i)=>[v,i]));
  const source=await (await read(root+language+'-reference.wav')).arrayBuffer();
  const h=new DataView(source);
  if(h.getUint32(24,true)!==24000 || h.getUint16(22,true)!==1 || h.getUint16(34,true)!==16 ||
    h.getUint32(36)!==0x64617461)throw Error('Invalid F5-TTS reference');
  const wave=new Int16Array(source,44,Math.round(24000*ref.seconds));
  const frames=Math.floor(wave.length/256);
  const encoder=new TextEncoder();
  const graph=async (name,providers=['wasm'])=>ort.InferenceSession.create(root+'F5_'+name+'.onnx',{executionProviders:providers});
  const pre=await graph('Preprocess'),transformer=await graph('Transformer',executionProviders),decoder=await graph('Decode');
  const clear=o=>Object.values(o).forEach(t=>t.dispose());
  function textIds(input){
    const chars=Array.from(input.replaceAll(';',','));
    const symbols=encodeChinese?JSON.parse(encodeChinese(chars.join(''))):chars;
    if(symbols.length!==chars.length)throw Error('Incomplete F5-TTS pinyin sequence');
    return symbols.flatMap((p,i)=>{
      p=f5Symbol(chars[i],p);
      if(!vocab.has(p))throw Error('Missing F5-TTS symbol '+p);
      return /\p{Script=Han}/u.test(chars[i])?[vocab.get(' '),vocab.get(p)]:[vocab.get(p)];
    });
  }
  async function utterance(text) {
    const tokens=textIds(ref.text+text);
    const length=Math.max(tokens.length+1,frames+2,frames+Math.floor(frames*encoder.encode(text).length/encoder.encode(ref.text).length));
    const prep={audio:new ort.Tensor('int16',wave,[1,1,wave.length]),text_ids:new ort.Tensor('int32',Int32Array.from(tokens),[1,tokens.length]),
      max_duration:new ort.Tensor('int64',BigInt64Array.of(BigInt(length)),[1])};
    const {ref_signal_len,...feeds}=await pre.run(prep);
    clear(prep);
    feeds['time_step.1']=new ort.Tensor('int32',Int32Array.of(0),[1]);
    let result;
    try {
      for(let i=0;i<31;i++){
        const next=await transformer.run(feeds);
        feeds.noise.dispose();feeds['time_step.1'].dispose();
        feeds.noise=next.denoised;feeds['time_step.1']=next.time_step;
        if(next.time_step.data[0]!==i+1)throw Error('Unexpected F5-TTS integration step');
      }
      result=await decoder.run({denoised:feeds.noise,ref_signal_len});
      return Float32Array.from(result.output_audio.data,x=>x/32768);
    } finally {clear(feeds);ref_signal_len.dispose();if(result)clear(result);}
  }
  return {split:text=>speechParts(text,language==='en'?94:30),utterance,
    async dispose(){encodeChinese?.destroy();for(const session of [pre,transformer,decoder])await session.release();}};
}

serveSpeech({name:'F5-TTS',languages:Object.keys(refs),revision:'42ca9ce72c336f113e80b4f5a8460f26aeac064c',voice:lang=>refs[lang].voice,
  precision:'FP32 ONNX with PCM16 boundaries',settings:lang=>({referenceSeconds:refs[lang].seconds,referenceText:refs[lang].text,
    maxCharacters:lang==='en'?94:30,steps:31,speed:1,noise:'Unseeded RandomNormalLike in preprocessing',
    frontend:lang==='en'?'Character vocabulary':'pypinyin 0.55.0 TONE3 with tone sandhi',
    providerScope:'Transformer on requested provider, preprocessing and decoding on WASM.'}),open});

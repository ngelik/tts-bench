import {createHash} from 'node:crypto';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {getModel} from '../lib/catalog.mjs';
import {fixtureLanguage} from './fixture-language.mjs';
import {readResult} from './results.mjs';
import {audioAttribution,makeClip,verifyAudioAttribution,wavInfo,MAX_CLIP_BYTES} from './audio.mjs';

const manifestPath='audio/examples.json';
const sha256=bytes=>createHash('sha256').update(bytes).digest('hex');
const receiptPath=id=>`audio/receipts/${id}.json`;
const clipPath=id=>`audio/examples/${id}.wav`;
const receiptUrl=path=>`https://github.com/ngelik/tts-bench/blob/main/${path}`;
const validId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9._-]{0,119}$/.test(id);

async function manifest(){
  const data=JSON.parse(await readFile(manifestPath,'utf8'));
  if(data.schemaVersion!==1||!Array.isArray(data.entries))throw new Error('Invalid short example manifest');
  return data;
}

function sourceTrial(result,model,backend){
  if(result.origin!=='native'||result.protocol?.smoke!==true||result.protocol?.scenario!=='warm'||
      result.fixture?.id?.endsWith('-smoke-v1')!==true||!validId(result.id))
    throw new Error('Short example requires a native three-span warm smoke receipt');
  const cell=result.cells.find(cell=>cell.model===model&&cell.backendRequested===backend&&cell.status==='measured');
  const trial=cell?.trials?.find(trial=>trial.index===1);
  if(!cell||cell.backendEffective!=='webgpu'||result.fixture.chunks!==3||!trial||
      trial.validation?.finitePcm!==true||trial.validation?.nonemptyChunks!==true)
    throw new Error('Short example requires a complete three-span WebGPU smoke trial');
  return {cell,trial};
}

export async function addExample({result,wav,model,backend}){
  if(model!=='reverb-tts-int4'||backend!=='webgpu')throw new Error('Only the reviewed Reverb WebGPU profile is supported');
  const receipt=await readFile(result);
  const measured=await readResult(resolve(result));
  const {cell,trial}=sourceTrial(measured,model,backend);
  const full=await readFile(wav);
  const info=wavInfo(full);
  if(sha256(full)!==trial.audio?.sha256||full.length!==trial.audio?.bytes||
      info.samples!==trial.samples||info.sampleRate!==trial.sampleRate)
    throw new Error('Short example WAV does not match its Chrome smoke receipt');
  const data=await manifest();
  if(data.entries.some(entry=>entry.resultId===measured.id))throw new Error('Short example already registered');
  const modelInfo=getModel(model),language=fixtureLanguage(measured),clip=makeClip(full);
  const path=clipPath(measured.id),receiptFile=receiptPath(measured.id);
  const entry={
    resultId:measured.id,model,backend,trialIndex:trial.index,voice:cell.voice,language,
    sourceCommit:measured.source.gitCommit,sourceDirty:measured.source.dirty,
    attribution:audioAttribution(model,language,modelInfo.displayName),
    modelTerms:modelInfo.license.model,sourceUrls:modelInfo.support.sources,
    receipt:{path:receiptFile,sha256:sha256(receipt)},
    clip:{path,sha256:sha256(clip),bytes:clip.length,startSample:0,...wavInfo(clip)},
    full:{url:null,sha256:sha256(full),bytes:full.length},
  };
  await mkdir(dirname(path),{recursive:true});
  await mkdir(dirname(receiptFile),{recursive:true});
  await writeFile(path,clip,{flag:'wx'});
  await writeFile(receiptFile,receipt,{flag:'wx'});
  data.entries.push(entry);
  data.entries.sort((a,b)=>a.language.localeCompare(b.language)||a.resultId.localeCompare(b.resultId));
  await writeFile(manifestPath,JSON.stringify(data,null,2)+'\n');
  return entry;
}

export async function checkExamples(){
  const data=await manifest(),seen=new Set(),paths=new Set(),verified=[];
  for(const entry of data.entries){
    if(entry.model!=='reverb-tts-int4'||entry.backend!=='webgpu'||!validId(entry.resultId)||
        seen.has(entry.resultId)||entry.receipt?.path!==receiptPath(entry.resultId)||
        entry.clip?.path!==clipPath(entry.resultId)||entry.full?.url!==null)
      throw new Error('Invalid or duplicate short example identity');
    seen.add(entry.resultId);paths.add(entry.clip.path);
    const bytes=await readFile(entry.receipt.path);
    if(sha256(bytes)!==entry.receipt.sha256)throw new Error('Short example receipt digest mismatch');
    const result=await readResult(resolve(entry.receipt.path));
    if(result.id!==entry.resultId||result.source.gitCommit!==entry.sourceCommit||
        result.source.dirty!==entry.sourceDirty||fixtureLanguage(result)!==entry.language)
      throw new Error('Short example receipt identity mismatch');
    const {cell,trial}=sourceTrial(result,entry.model,entry.backend);
    if(entry.voice!==cell.voice||entry.trialIndex!==trial.index||
        entry.full.sha256!==trial.audio.sha256||entry.full.bytes!==trial.audio.bytes)
      throw new Error('Short example is not bound to its Chrome trial');
    verifyAudioAttribution(entry);
    const clip=await readFile(entry.clip.path),info=wavInfo(clip);
    if(clip.length>MAX_CLIP_BYTES||clip.length!==entry.clip.bytes||sha256(clip)!==entry.clip.sha256||
        info.sampleRate!==trial.sampleRate||info.samples!==Math.min(trial.samples,trial.sampleRate*30)||
        entry.clip.startSample!==0||['samples','sampleRate','seconds'].some(key=>entry.clip[key]!==info[key]))
      throw new Error('Invalid short example clip');
    verified.push({...entry,scenario:'smoke',sampleOnly:true,
      sourceCreatedAt:result.createdAt,sourceOrigin:'native',
      matchesSelectedWarm:false,matchesSelectedMemory:false,
      reportUrl:receiptUrl(entry.receipt.path)});
  }
  for(const file of await readdir('audio/examples'))if(!paths.has(`audio/examples/${file}`))throw new Error(`Unregistered short example: ${file}`);
  return verified;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [action,...args]=process.argv.slice(2);
  if(action==='check')console.log('PASS short examples:',(await checkExamples()).length);
  else if(action==='add'){
    const options={};
    for(let i=0;i<args.length;i++){
      if(!['--result','--wav','--model','--backend'].includes(args[i])||!args[i+1])
        throw new Error('Use: node tools/example-audio.mjs add --result JSON --wav WAV --model ID --backend webgpu');
      options[args[i].slice(2)]=args[++i];
    }
    console.log((await addExample(options)).clip.path);
  }else throw new Error('Use: node tools/example-audio.mjs add|check');
}

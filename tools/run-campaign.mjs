// Sequential campaign orchestration only. Inference remains in headed Chrome.
import {spawn, execFileSync} from 'node:child_process';
import {readFile, mkdir, writeFile, appendFile} from 'node:fs/promises';
import {resolve, dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {effectiveCampaignCell, validateCampaignCell} from '../lib/campaign-plan.mjs';
import {resolveProtocolId} from '../lib/benchmark-policy.mjs';
import {getModel} from '../lib/catalog.mjs';
import {assertFixtureLanguageForModel, assertSettingsLanguageMatchesFixture, canonicalLanguageTag, defaultFixtureForModel, getBenchmarkFixture, requiredFixtureForModel} from '../lib/benchmark-fixtures.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2), options={};
for(let i=0;i<args.length;i++) {
  if(args[i]==='--accept-license') options.accept=true;
  else if(args[i]==='--dry-run') options.dryRun=true;
  else if(['--plan','--machine'].includes(args[i])&&args[i+1]) options[args[i].slice(2)]=args[++i];
  else throw new Error('Use --plan JSON --machine "Actual hardware label" --accept-license');
}
if(!options.plan||(!options.dryRun&&(!options.machine||!options.accept))) throw new Error('Plan, actual machine label and reviewed license acknowledgement are required for execution.');
const raw=await readFile(resolve(options.plan)), plan=JSON.parse(raw);
if(plan.schemaVersion!==1||!Array.isArray(plan.cells)||!plan.cells.length) throw new Error('Invalid campaign plan');
if(plan.sourceCommit!==undefined&&(typeof plan.sourceCommit!=='string'||!/^[a-f0-9]{40,64}$/.test(plan.sourceCommit))) throw new Error('Invalid campaign sourceCommit pin');
for(const cell of plan.cells) {
  getModel(cell.model);
  validateCampaignCell(cell);
}
const fixtureId=plan.fixtureId??defaultFixtureForModel(plan.cells[0].model),fixture=getBenchmarkFixture(fixtureId);
if(!fixture)throw new Error('Unknown campaign fixture: '+fixtureId);
for(const cell of plan.cells){
  const requiredFixture=requiredFixtureForModel(cell.model);
  if(requiredFixture&&fixtureId!==requiredFixture)throw new Error(`Model ${cell.model} requires campaign fixture ${requiredFixture}.`);
  assertFixtureLanguageForModel(cell.model, fixture, {backend:cell.backend});
}
const effectivePlan={...plan,fixtureId,cells:plan.cells.map(effectiveCampaignCell)};
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const commit=git('rev-parse','HEAD');
if(!options.dryRun&&plan.sourceCommit!==undefined&&plan.sourceCommit!==commit) throw new Error(`Campaign plan sourceCommit ${plan.sourceCommit} does not match current HEAD ${commit}.`);
const assertSource=()=>{if(git('status','--porcelain')||git('rev-parse','HEAD')!==commit)throw new Error('Campaign requires the same clean committed source for every cell.');};
assertSource();
if(options.dryRun) {
  const output=JSON.stringify({
    currentSourceCommit:commit,
    requestedSourceCommit:plan.sourceCommit??null,
    sourceCommitMatches:plan.sourceCommit===undefined||plan.sourceCommit===commit,
    replayOf:plan.replayOf??null,
    fixtureId,
    fixture:{id:fixture.id,language:fixture.language,sha256:fixture.sha256,characters:fixture.characters,unicodeCodePoints:fixture.unicodeCodePoints,utf8Bytes:fixture.utf8Bytes,chunks:fixture.chunks,source:fixture.source},
    cells:plan.cells.map((requestedCell,index)=>({
      index:index+1,
      model:requestedCell.model,
      backend:requestedCell.backend,
      scenario:requestedCell.scenario,
      protocolId:resolveProtocolId(requestedCell),
      requestedRepetitions:requestedCell.repetitions,
      effectiveRepetitions:effectivePlan.cells[index].repetitions,
    })),
  },null,2)+'\n';
  await new Promise(resolve=>process.stdout.write(output,resolve));
  process.exit(0);
}
const id=new Date().toISOString().replace(/[:.]/g,'-')+'-'+createHash('sha256').update(raw).digest('hex').slice(0,12);
const out=join(root,'runs','campaign-'+id);await mkdir(out,{recursive:true});
await writeFile(join(out,'plan.json'),raw);
await writeFile(join(out,'effective-plan.json'),JSON.stringify(effectivePlan,null,2)+'\n');
let child=null,aborted=false,failures=0,stoppedOnFailure=false;
const stop=()=>{aborted=true;child?.kill('SIGINT');};process.once('SIGINT',stop);process.once('SIGTERM',stop);
try {
 for(const [index,requestedCell] of plan.cells.entries()) {
  const cell=effectivePlan.cells[index];
  if(aborted)break;assertSource();
  const repetitionNote=`requested n=${requestedCell.repetitions}; effective n=${cell.repetitions}`;
  const note=`Campaign ${id}; cell ${index+1}/${plan.cells.length}; source ${commit}; fixture ${fixture.id} (${fixture.language}, ${fixture.characters} JavaScript characters, ${fixture.chunks} spans); ${repetitionNote}; ${plan.conditions??'Record local power and background conditions separately.'}`;
  const command=['bin/bench.mjs','run','--model',cell.model,'--backend',cell.backend,'--scenario',cell.scenario,'--fixture',fixture.id,'--repetitions',String(cell.warmProtocol?requestedCell.repetitions:cell.repetitions),'--machine',options.machine,'--accept-license','--note',note];
  if(cell.warmProtocol)command.push('--warm-protocol',cell.warmProtocol);
  if(cell.timeoutMinutes!==undefined)command.push('--timeout-minutes',String(cell.timeoutMinutes));
  if(cell.resources)command.push('--resources');
  console.log(`START ${index+1}/${plan.cells.length} ${cell.model}/${cell.backend}/${cell.scenario} · requested n=${requestedCell.repetitions}, effective n=${cell.repetitions}`);
  await writeFile(join(out,'status.json'),JSON.stringify({index,requestedCell,cell,fixtureId,commit,startedAt:new Date().toISOString()},null,2)+'\n');
  let stdout='';
  const code=await new Promise((ok,bad)=>{
    child=spawn(process.execPath,command,{cwd:root,stdio:['ignore','pipe','inherit']});
    child.stdout.on('data',data=>{process.stdout.write(data);stdout+=data.toString();});
    child.once('error',bad);child.once('exit',(code,signal)=>ok(code??(signal?130:1)));
  });child=null;
  let summary=null,reviewError=null;
  try {
    try { summary=JSON.parse(stdout.trim()); } catch {}
    if(code) throw new Error(`Benchmark process exited ${code}`);
    if(!summary) throw new Error('Benchmark did not return a JSON receipt summary');
    if(typeof summary.id!=='string'||!/^[a-z0-9][a-z0-9._-]+$/.test(summary.id)||summary.result!==`runs/${summary.id}/result.json`) throw new Error('Unexpected benchmark receipt path');
    const receipt=JSON.parse(await readFile(join(root,summary.result),'utf8'));
    const observedFixture=receipt.fixture??{};
    const fixtureMatches=observedFixture.id===fixture.id&&observedFixture.sha256===fixture.sha256&&observedFixture.characters===fixture.characters&&observedFixture.chunks===fixture.chunks&&
      (observedFixture.language===undefined||observedFixture.language===fixture.language)&&
      (observedFixture.unicodeCodePoints===undefined||observedFixture.unicodeCodePoints===fixture.unicodeCodePoints)&&
      (observedFixture.utf8Bytes===undefined||observedFixture.utf8Bytes===fixture.utf8Bytes)&&
      (observedFixture.source===undefined||isDeepStrictEqual(observedFixture.source,fixture.source));
    const canonicalEnglishFixture=fixture.id==='english-20k-v1'&&canonicalLanguageTag(fixture.language)==='en';
    const nonEnglishFixtureComplete=canonicalEnglishFixture||(observedFixture.language===fixture.language&&observedFixture.unicodeCodePoints===fixture.unicodeCodePoints&&observedFixture.utf8Bytes===fixture.utf8Bytes&&isDeepStrictEqual(observedFixture.source,fixture.source));
    if(receipt.source?.dirty!==false||receipt.source?.gitCommit!==commit||receipt.protocol?.smoke!==false||receipt.protocol?.scenario!==cell.scenario||receipt.protocol?.repetitions!==cell.repetitions||!fixtureMatches||!nonEnglishFixtureComplete) throw new Error('Receipt is not a clean-source result for the exact registered campaign fixture and effective cell');
    if(receipt.protocol?.id!==resolveProtocolId(cell))throw new Error('Receipt protocol does not match the campaign cell');
    if(cell.warmProtocol&&receipt.protocol?.warmupRuns!==1)throw new Error(`Receipt protocol does not match the warm ${cell.warmProtocol} campaign cell`);
    if(!Array.isArray(receipt.notes)||!receipt.notes.some(entry=>typeof entry==='string'&&entry.includes(repetitionNote))) throw new Error('Receipt does not record requested and effective campaign repetitions');
    if(!Array.isArray(receipt.cells)||receipt.cells.length!==1||!['measured','unsupported'].includes(receipt.cells[0].status)) throw new Error('Unexpected benchmark status');
    if(receipt.cells[0].status==='measured'&&!canonicalEnglishFixture) assertSettingsLanguageMatchesFixture(receipt.cells[0].settings, fixture);
    if(cell.warmProtocol==='v3'&&receipt.cells[0].status==='measured'){
      const resultCell=receipt.cells[0],warmup=resultCell.warmup?.[0],trial=resultCell.trials?.[0];
      if(resultCell.warmup?.length!==1||resultCell.trials?.length!==1) throw new Error('Warm v3 requires exactly one excluded warm-up and one scored full article');
      if(warmup?.memory?.availability!=='measured') throw new Error('Warm v3 requires measured RSS from the excluded warm-up');
      if(!trial||trial.memory!==undefined||trial.metrics?.generationMeanRssBytes!==undefined||trial.metrics?.generationRssSampleCount!==undefined||trial.metrics?.articleCallPeakRssBytes!==undefined) throw new Error('Warm v3 scored timing must run without RSS sampling');
      if(!Number.isFinite(trial.metrics?.firstPcmMs)||typeof trial.audio?.sha256!=='string'||!Number.isSafeInteger(trial.audio?.bytes)) throw new Error('Warm v3 requires first-PCM timing and the scored article audio digest');
    }
    if(cell.resources&&receipt.cells[0].status==='measured'&&(!receipt.cells[0].trials.length||receipt.cells[0].trials.some(t=>t.memory?.availability!=='measured'))) throw new Error('Generation RAM was not sufficiently sampled; inspect before continuing');
  } catch(error) { reviewError=String(error.message??error);failures++;stoppedOnFailure=true; }
  await appendFile(join(out,'attempts.jsonl'),JSON.stringify({index,requestedCell,cell,fixtureId,commit,exitCode:code,resultId:summary?.id??null,resultPath:summary?.result??null,reviewError,finishedAt:new Date().toISOString()})+'\n');
  if(reviewError){console.error('STOP: '+reviewError);break;}

 }
 await writeFile(join(out,'finished.json'),JSON.stringify({commit,fixtureId,aborted,failures,stoppedOnFailure,finishedAt:new Date().toISOString()},null,2)+'\n');
}finally{process.removeListener('SIGINT',stop);process.removeListener('SIGTERM',stop);}
if(aborted||failures)process.exitCode=aborted?130:1;

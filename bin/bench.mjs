#!/usr/bin/env node
import { defaultFixtureForModel, frontendLanguagesForModel, getBenchmarkFixture } from '../lib/benchmark-fixtures.mjs';
import { runBenchmark } from '../lib/runner.mjs';
import { prepareAssets, listModels } from '../lib/assets.mjs';

const argv=process.argv.slice(2);
const usage=`Browser TTS Benchmark

  npm run bench -- models [--language TAG]
  npm run fixtures -- list
  npm run assets -- fetch --model phonon
  npm run assets -- verify --model phonon
  npm run assets -- import --model phonon --source /path/to/asset-tree
  npm run bench -- run --model phonon --backend cpu --smoke
  npm run bench -- run --model paradee --backend webgpu --scenario warm --machine "M1 Pro"

Options: --model ID --backend cpu|webgpu --scenario warm|cold|cached|network|offline|switch
         --repetitions N --machine LABEL --chrome PATH --fixture ID --smoke --resources
         --warm-protocol v2|v3 (full warm runs only; v2 scores three articles, v3 scores one after a warm-up RSS sample)
         --accept-license --timeout-minutes N --predecessor ID --note TEXT

Warm defaults to one excluded full article plus five full scored articles. New warm tests for models with more than one billion parameters use one scored article after that excluded warm-up. The threshold uses sourced parameter counts for the registered model, not staged weight bytes; requested/default and effective counts are recorded. Fun-CosyVoice3 retains one scored repetition for every new test scenario.
Warm v3 requires --repetitions 1: RSS is sampled every 500 ms during the excluded full-article warm-up, then disabled for the one scored full article.
Cold/cached/network default to three trials; offline/switch default to one.
--smoke is a short nonpublishable diagnostic. Network uses a shared 1 Mbps limiter.
Assets are staged separately. Inference cannot contact third-party services.
Results and optional audio stay in ignored runs/ until explicitly submitted.
`;
function options(args){const out={};const flags=new Set(['smoke','resources','accept-license']);const valued=new Set(['model','backend','scenario','repetitions','machine','chrome','fixture','source','timeout-minutes','predecessor','note','warm-protocol']);for(let i=0;i<args.length;i++){const arg=args[i];if(!arg.startsWith('--'))throw new Error(`Unexpected argument: ${arg}`);const key=arg.slice(2);if(flags.has(key))out[key]=true;else if(valued.has(key)&&args[i+1]&&!args[i+1].startsWith('--'))out[key]=args[++i];else throw new Error(`Unknown option or missing value: ${arg}`);}return out;}
try{
 if(!argv.length||argv.includes('--help')||argv[0]==='help'){console.log(usage);}
 else if (argv[0] === 'models') {
   if (argv.length !== 1 && (argv.length !== 3 || argv[1] !== '--language')) {
     throw new Error('Usage: models [--language TAG]');
   }
   const language = argv.length === 3 ? Intl.getCanonicalLocales(argv[2])[0] : null;
   const models = listModels()
     .map(model => ({ ...model, frontendLanguages: frontendLanguagesForModel(model.id) }))
     .filter(model => !language || model.frontendLanguages.includes(language));
   console.log(JSON.stringify(models, null, 2));
 }
 else if(argv[0]==='assets'){
  const mode=argv[1];if(!['fetch','verify','import'].includes(mode))throw new Error('Choose assets fetch, verify or import');
  const o=options(argv.slice(2));if(!o.model)throw new Error('--model is required');
  const fixtureId=o.fixture??defaultFixtureForModel(o.model);
  const fixture=getBenchmarkFixture(fixtureId);
  if(!fixture)throw new Error('Unknown benchmark fixture: '+fixtureId);
  const receipt=await prepareAssets(o.model,{mode,source:o.source,fixtureLanguage:fixture.language,acceptLicense:o['accept-license']===true});
  console.log(JSON.stringify(receipt,null,2));
 }else if(argv[0]==='run')console.log(JSON.stringify(await runBenchmark(options(argv.slice(1))),null,2));
 else throw new Error('Unknown command; use --help');
}catch(error){console.error(error.message);process.exitCode=1;}

import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {buildDashboardData} from './dashboard-data.mjs';

export function sampleCoverage(data,modelId){
  const boards=[['en',data],...Object.entries(data.byLanguage??{})];
  const rows=[];
  for(const [language,board] of boards){
    const model=board.models?.find(entry=>entry.id===modelId);
    if(!model)continue;
    for(const backend of ['cpu','webgpu']){
      if(model.warm?.[backend]?.status!=='measured')continue;
      const sample=model.playbackAudio?.[backend];
      rows.push({language,backend,scoreReceipt:model.warm[backend].resultId,
        sampleReceipt:sample?.resultId??null,
        sampleKind:sample?.sampleOnly?'separate smoke example':sample?'scored or separate article':'missing',
        seconds:sample?.clip?.seconds??null,
        available:Boolean(sample&&sample.clip?.seconds>0&&sample.clip.seconds<=30)});
    }
  }
  return rows;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);
  if(args.length!==2||args[0]!=='--model'||!args[1])throw new Error('Use: node tools/check-model-samples.mjs --model MODEL');
  const rows=sampleCoverage(await buildDashboardData(),args[1]);
  if(!rows.length)throw new Error(`No measured dashboard rows for ${args[1]}`);
  for(const row of rows)console.log(`${row.language}\t${row.backend}\t${row.available?'sample '+row.seconds+' s':'MISSING'}\t${row.sampleKind}\t${row.sampleReceipt??'-'}`);
  if(rows.some(row=>!row.available))process.exitCode=1;
  else console.log(`PASS model samples: ${rows.length}/${rows.length} measured rows have short audio`);
}

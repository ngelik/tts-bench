import {loadMemoryEvidence} from './memory-evidence.mjs';
import { resolve, basename } from 'node:path';
import { readFile, readdir } from 'node:fs/promises';
import { resultPaths, readResult, sha256 } from './results.mjs';
import { normalizeChartCoordinates, renderReport } from './report.mjs';
import { verifySource } from './provenance.mjs';
const sourceCache=new Map();
const root=resolve(process.argv[2]??'results');
const paths=root.endsWith('.json')?[root]:await resultPaths(root);
if(!paths.length)throw new Error('No result.json files found');
for (const file of paths) {
  const result = await readResult(file, {publication: true});
  verifySource(result, process.cwd(), sourceCache);
  const base = resolve(file, '..');
  if (JSON.stringify((await readdir(base)).sort()) !== JSON.stringify(['chart.svg','checksums.json','result.json','summary.md'])) {
    throw new Error(`${file}: result bundle must contain exactly four public artifacts`);
  }
  if (basename(base) !== result.id) throw new Error(`${file}: result directory must match result.id`);

  const rendered = renderReport(result);
  const summary = await readFile(resolve(base, 'summary.md'), 'utf8');
  const svg = await readFile(resolve(base, 'chart.svg'), 'utf8');
  if (summary !== rendered.markdown) throw new Error(`${file}: stale summary.md, rerun npm run report`);
  if (normalizeChartCoordinates(svg) !== rendered.svg) {
    throw new Error(`${file}: stale chart.svg, rerun npm run report`);
  }

  const checks = JSON.parse(await readFile(resolve(base, 'checksums.json'), 'utf8'));
  if (JSON.stringify(Object.keys(checks).sort()) !== JSON.stringify(['chart.svg','result.json','summary.md'])) {
    throw new Error(`${file}: unexpected checksum entries`);
  }
  for (const [name, digest] of Object.entries(checks)) {
    if (sha256(await readFile(resolve(base, name))) !== digest) throw new Error(`${file}: checksum mismatch for ${name}`);
  }
  console.log(`PASS ${result.id}: ${result.cells.length} cells`);
}

console.log('PASS memory evidence:',(await loadMemoryEvidence()).length,'cells');

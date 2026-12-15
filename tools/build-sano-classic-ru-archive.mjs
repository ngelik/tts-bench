// Deterministically combine the pinned upstream Russian lexicon files for import.
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
const [source, output] = process.argv.slice(2);
if (!source || !output)
  throw Error(
    'Usage: node tools/build-sano-classic-ru-archive.mjs UPSTREAM_WEB/g2p-lazy/ru ARTIFACT_ROOT/models/sano-classic/REV/web/g2p-lazy/ru/archive.json',
  );
const files = [];
async function walk(dir, prefix = '') {
  for (const e of (await readdir(dir, { withFileTypes: true })).sort((a, b) =>
    a.name.localeCompare(b.name, 'en'),
  )) {
    const name = prefix + e.name;
    if (e.isDirectory()) await walk(join(dir, e.name), name + '/');
    else if (e.isFile() && name !== 'archive.json') files.push(name);
    else if (!e.isFile()) throw Error('Unexpected filesystem entry: ' + name);
  }
}
await walk(resolve(source));
const data = {};
for (const file of files) data[file] = await readFile(join(source, file), 'utf8');
await mkdir(dirname(resolve(output)), { recursive: true });
await writeFile(resolve(output), JSON.stringify(data));
console.log(`Archived ${files.length} files to ${output}`);

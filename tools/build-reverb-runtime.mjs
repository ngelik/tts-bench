import { build } from 'vite';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';

await build({
  configFile: false,
  root: process.cwd(),
  logLevel: 'warn',
  build: {
    outDir: resolve('.cache/reverb-runtime-build'), emptyOutDir: true,
    copyPublicDir: false, minify: false, target: 'es2022', modulePreload: false,
    rollupOptions: {
      input: resolve('web/workers/reverb.mjs'),
      output: { entryFileNames: 'worker.mjs' },
    },
  },
});

const bytes = await readFile('.cache/reverb-runtime-build/worker.mjs');
const lock = JSON.parse(await readFile('assets.lock.json', 'utf8'));
const entry = lock.models['reverb-tts-int4'].runtime.files[0];
const sha256 = createHash('sha256').update(bytes).digest('hex');
if (bytes.length !== entry.bytes || sha256 !== entry.sha256) {
  throw new Error(`Reverb runtime bundle differs from the pinned build: ${bytes.length} bytes, ${sha256}`);
}
const destination = resolve('.cache/public', entry.target);
await mkdir(resolve(destination, '..'), { recursive: true });
await copyFile('.cache/reverb-runtime-build/worker.mjs', destination);

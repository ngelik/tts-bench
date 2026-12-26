import { createRpcAdapter } from './rpc-bridge.mjs';
import { fetchModelAsset } from '../cache-model-asset.mjs';

export async function createJapaneseAdapter(model) {
  const url = new URL('../workers/japanese-wasm.mjs', import.meta.url);
  if (model === 'chibi-tts-int4') return createRpcAdapter(url, model, { model });
  if (model !== 'koyori-tts-nano') throw new Error('Unknown Japanese WASM model');

  // The official browser release ships a JSON-quoted worker with embedded WASM.
  const revision = '20dd6719bc9cc012eaf5203051fb491ab21a4272';
  const response = await fetchModelAsset('/models/koyori-tts-nano/docs/assets/nano.js', revision);
  const source = (await response.text()).trim();
  if (!source.startsWith('const nanoSource=') || !source.endsWith(';')) throw new Error('Invalid Koyori bundle');
  const script = JSON.parse(source.slice('const nanoSource='.length, -1));
  const blob = new Blob([script, '\nself.koyori = { nanoWasm, ids };\n',
    'import ' + JSON.stringify(url.href) + ';'], { type: 'text/javascript' });
  const local = URL.createObjectURL(blob);
  return createRpcAdapter(local, model, { model }, { onDispose: () => URL.revokeObjectURL(local) });
}

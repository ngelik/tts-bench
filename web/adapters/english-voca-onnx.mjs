import { createRpcAdapter } from './rpc-bridge.mjs';

export function createEnglishVocaAdapter(modelId) {
  return createRpcAdapter(new URL('../workers/english-voca-onnx.mjs', import.meta.url), modelId, { modelId });
}

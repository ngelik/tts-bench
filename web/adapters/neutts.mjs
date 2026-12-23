import { validatePcm16Article } from '../audio8/signal.mjs';
import { createRpcAdapter } from './rpc-bridge.mjs';

export function createNeuTtsAdapter(profile) {
  const worker = createRpcAdapter(new URL('../workers/neutts.mjs', import.meta.url), 'NeuTTS', { profile });
  return { ...worker, validateArticle: (pcm, rate, counts) => validatePcm16Article(pcm, rate, counts, 'NeuTTS') };
}

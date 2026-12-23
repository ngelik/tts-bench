import { validatePcm16Article } from '../audio8/signal.mjs';
import { createRpcAdapter } from './rpc-bridge.mjs';

export function createNeuTtsAdapter(profile) {
  const url = profile === 'mini-1' ? new URL('../workers/neutts-mini.mjs', import.meta.url) : new URL('../workers/neutts.mjs', import.meta.url);
  const worker = createRpcAdapter(url, 'NeuTTS', { profile });
  return { ...worker, validateArticle: (pcm, rate, counts) => validatePcm16Article(pcm, rate, counts, 'NeuTTS') };
}

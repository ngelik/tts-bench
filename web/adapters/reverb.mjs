import { createRpcAdapter } from './rpc-bridge.mjs';

export function createReverbAdapter() {
  return createRpcAdapter(new URL('/runtimes/reverb-tts/0.5.0/worker.mjs', self.location.origin), 'Reverb-TTS');
}

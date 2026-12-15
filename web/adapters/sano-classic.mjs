import { createRpcAdapter } from './rpc-bridge.mjs';
import { SANO_CLASSIC_PROFILES } from './sano-classic-profiles.mjs';
export function createSanoClassicAdapter(modelId) {
  const profile = SANO_CLASSIC_PROFILES[modelId];
  if (!profile) throw new Error(`Unknown Sano classic profile: ${modelId}`);
  let rpc;
  return {
    async initialize(options = {}) {
      if (options.backend !== 'cpu')
        return {
          status: 'unsupported',
          reason: 'Sano classic uses CPU WebAssembly only.',
          backendEffective: 'none',
          voice: profile.voiceKey,
          precision: 'Pinned voice metadata',
          settings: { ...profile, executionProviders: [] },
          capability: { gpuDispatchVerified: false, description: 'No WebGPU path.' },
        };
      rpc = createRpcAdapter(
        new URL('../workers/sano-classic.js', import.meta.url),
        'Sano classic',
        { profile },
        {},
        {},
      );
      try {
        return await rpc.initialize(options);
      } catch (e) {
        await rpc.dispose().catch(() => {});
        rpc = null;
        throw e;
      }
    },
    async generateChunk(chunk, options) {
      if (!rpc) throw Error('Sano classic is not initialized');
      return rpc.generateChunk(chunk, options);
    },
    async diagnostic(options) {
      if (!rpc) throw Error('Sano classic is not initialized');
      return rpc.diagnostic(options);
    },
    async dispose() {
      const old = rpc;
      rpc = null;
      if (old) await old.dispose();
    },
  };
}

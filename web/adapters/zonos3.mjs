import { createRpcAdapter } from './rpc-bridge.mjs';
import { createZonos3CpuAdapter } from './zonos3-cpu.mjs';
import { ZONOS3_MODEL_CONFIG } from '../zonos3/runtime-policy.mjs';
import { zonos3CpuRouteGuard } from '../zonos3/locale-routes.mjs';

export function createZonos3Adapter() {
  let backend = null;
  let adapter = null;
  return {
    async initialize(options = {}) {
      await this.dispose();
      backend = options.backend;
      if (backend === 'cpu') {
        const route = zonos3CpuRouteGuard({
          fixtureId: options.fixtureId ?? 'english-20k-v1',
          language: options.language ?? 'en',
          sourceSha256: options.sourceSha256,
        });
        if (!route.allowed) {
          const reason = `ZONOS3 CPU supports only the existing English fixture route: ${route.reason}`;
          return {
            status: 'unsupported',
            reason,
            backendEffective: 'none',
            voice: ZONOS3_MODEL_CONFIG.info.voice,
            precision: 'not initialized',
            settings: { ...ZONOS3_MODEL_CONFIG.info, language: options.language ?? 'en', voiceSourceLanguage: 'en-GB' },
            capability: { gpuDispatchVerified: false, description: reason },
          };
        }
        adapter = createZonos3CpuAdapter(ZONOS3_MODEL_CONFIG);
        return adapter.initialize(options);
      }
      if (backend === 'webgpu') {
        adapter = createRpcAdapter(new URL('../workers/zonos3.mjs', import.meta.url), 'ZONOS3-Mini WebGPU');
        return adapter.initialize(options);
      }
      return {
        status: 'unsupported',
        reason: 'ZONOS3-Mini supports the CPU/WASM audio.cpp route and the official WebGPU browser route only.',
        backendEffective: 'none',
        voice: ZONOS3_MODEL_CONFIG.info.voice,
        precision: 'unknown',
        settings: { ...ZONOS3_MODEL_CONFIG.info },
        capability: { gpuDispatchVerified: false, description: 'The requested backend is not supported by either pinned ZONOS3 runtime.' },
      };
    },
    async generateChunk(chunk, options) {
      if (!adapter) throw new Error('ZONOS3-Mini is not initialized.');
      return adapter.generateChunk(chunk, options);
    },
    async dispose() {
      const current = adapter;
      adapter = null;
      backend = null;
      if (current) await current.dispose();
    },
  };
}

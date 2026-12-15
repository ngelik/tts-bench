const VOICES = Object.freeze({
  'amy-nano': 'en',
  'hfc-nano': 'en',
  'kristin-nano': 'en',
  'german-nano': 'de',
  'french-nano': 'fr',
  'spanish-nano': 'es-ES',
  'italian-nano': 'it',
  'vietnamese-nano': 'vi',
  'russian-nano': 'ru',
  'en-hfc-26k': 'en',
  'heartnano-dsp': 'en',
  'hindi-nano': 'hi',
  'indonesian-nano': 'id',
  'nepali-nano': 'ne',
});
export const SANO_WEB_NANO_VOICES = VOICES;
export function createSanoWebNanoAdapter(key) {
  if (!Object.hasOwn(VOICES, key)) throw new Error('Unknown Sano nano voice');
  let worker,
    next = 0;
  const pending = new Map();
  function request(action, payload = {}, onFirstPcm) {
    return new Promise((resolve, reject) => {
      const id = ++next;
      pending.set(id, { resolve, reject, onFirstPcm, parts: [] });
      worker.postMessage({ id, action, ...payload });
    });
  }
  return {
    async initialize(options = {}) {
      if (options.backend !== 'cpu') {
        const reason =
          'The official Sano nano browser path uses JavaScript and WebAssembly on CPU; WebGPU is unavailable.';
        return {
          status: 'unsupported',
          reason,
          backendEffective: 'none',
          voice: key,
          precision:
            key === 'en-hfc-26k'
              ? 'FP16 model'
              : key === 'heartnano-dsp'
                ? 'INT8 front and FP32 decoder'
                : 'INT8 frontend, FP16 decoder',
          settings: { language: VOICES[key], voiceKey: key, executionProviders: [] },
          capability: { gpuDispatchVerified: false, description: reason },
        };
      }
      worker = new Worker(
        new URL(
          key === 'heartnano-dsp' ? '../workers/sano-web-heartnano.js' : '../workers/sano-web-nano.js',
          import.meta.url,
        ),
      );
      worker.onmessage = ({ data }) => {
        const p = pending.get(data.id);
        if (!p) return;
        if (data.event === 'pcm') {
          p.parts.push(data.samples);
          if (p.parts.length === 1) p.onFirstPcm?.();
          return;
        }
        pending.delete(data.id);
        if (data.error) p.reject(new Error(data.error));
        else {
          if (data.value && p.parts.length) data.value.parts = p.parts;
          p.resolve(data.value);
        }
      };
      worker.onerror = (e) => {
        for (const p of pending.values()) p.reject(new Error(e.message || 'Sano nano worker error'));
        pending.clear();
      };
      try {
        return await request('initialize', {
          key,
          language: VOICES[key],
          probe: options.probe,
          probeText: options.probeText,
        });
      } catch (e) {
        worker.terminate();
        worker = null;
        throw e;
      }
    },
    async generateChunk(chunk, { onFirstPcm } = {}) {
      return request('generate', { chunk }, onFirstPcm);
    },
    async dispose() {
      if (!worker) return;
      worker.terminate();
      worker = null;
      for (const p of pending.values()) p.reject(new Error('Sano nano worker disposed'));
      pending.clear();
    },
  };
}

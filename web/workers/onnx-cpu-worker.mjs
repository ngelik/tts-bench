import { fetchModelAsset } from '../cache-model-asset.mjs';

export function startOnnxCpuWorker(profile) {
  let engine;
  async function generate(chunk, firstPcm) {
    const parts = [];
    for (const input of await engine.prepare(chunk.text)) {
      for await (const pcm of engine.synthesize(input)) {
        if (!(pcm instanceof Float32Array) || !pcm.length) throw new Error('Expected nonempty FP32 PCM');
        parts.push(pcm);
        if (parts.length === 1) firstPcm?.();
      }
    }
    if (!parts.length) throw new Error('Source span produced no audio');
    return { parts, sampleRate: profile.sampleRate, completedChunkId: chunk.id };
  }

  async function initialize({ backend, probe, probeText, auditTexts = [], language }) {
    const settings = { language: 'en', threads: 1, runtimeRelease: 'onnxruntime-web@1.23.2', ...profile.settings };
    if (profile.languages?.includes(language)) settings.language = language;
    const info = { voice: profile.voice, precision: profile.precision ?? 'FP32', settings };
    if (backend !== 'cpu') {
      const reason = 'The benchmark profile implements the single-thread WASM provider.';
      return { ...info, status: 'unsupported', backendEffective: 'none', reason,
        capability: { gpuDispatchVerified: false, description: reason } };
    }
    const root = '/models/' + profile.id + '/' + profile.revision + '/';
    const asset = async path => (
      await fetchModelAsset(root + path, profile.revision, { bufferBeforeCache: true })
    ).arrayBuffer();
    const ortBase = profile.ortBase ?? '/runtimes/onnxruntime-web/1.23.2/';
    const ort = await import(ortBase + 'ort.wasm.min.mjs');
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.proxy = false;
    ort.env.wasm.wasmPaths = {
      wasm: ortBase + 'ort-wasm-simd-threaded.wasm', mjs: ortBase + 'ort-wasm-simd-threaded.mjs',
    };
    if (profile.cacheWasmRuntime) {
      const wasm = await fetchModelAsset(ort.env.wasm.wasmPaths.wasm, profile.revision, { bufferBeforeCache: true });
      ort.env.wasm.wasmBinary = new Uint8Array(await wasm.arrayBuffer());
    }
    engine = await profile.open({ asset, ort, root, language: settings.language });
    let description = 'Explicit WASM provider, one thread. Frontend and synthesis run inside the browser worker.';
    if (probe) {
      let count = 0;
      for (const { text } of auditTexts) {
        const inputs = await engine.prepare(text, true);
        if (!inputs.length) throw new Error('Empty frontend audit span');
        count += inputs.length;
      }
      if (auditTexts.length) description += ` Audited ${auditTexts.length} source spans and ${count} utterances.`;
      const { parts } = await generate({ id: 'probe', text: probeText });
      if (!parts.every(p => p.every(Number.isFinite)) || !parts.some(p => p.some(v => v !== 0))) throw new Error('Invalid probe PCM');
    }
    return { ...info, status: 'measured', backendEffective: 'cpu/wasm',
      capability: { gpuDispatchVerified: null, description } };
  }

  self.onmessage = async ({ data: { id, action, options, chunk } }) => {
    try {
      let value;
      if (action === 'initialize') value = await initialize(options);
      else if (action === 'generate') value = await generate(chunk, () => self.postMessage({ id, event: 'first-pcm' }));
      else if (action === 'dispose') await engine?.close();
      else throw new Error('Unknown CPU ONNX worker action');
      self.postMessage({ id, value }, value?.parts?.map(part => part.buffer) ?? []);
    } catch (error) {
      self.postMessage({ id, error: String(error?.message ?? error) });
    }
  };
}

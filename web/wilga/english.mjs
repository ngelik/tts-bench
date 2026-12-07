export const revision = '21dc156d4550354d88b2d47da02da6f18b86a87c';
export const configFile = 'en/config.json';
export const modelFile = 'en/model.onnx';
export const voice = 'emma';
export const settings = {
  frontend: 'Wilga 0.3.0 English WebAssembly frontend and official browser sentence handling',
  express: [0, 0], sentenceGapSeconds: 0, peakLimit: 0.99,
};

export async function openFrontend({ asset, base, config }) {
  const { Wilga, sentences, finished, shorter } = await import(base + 'web/wilga.js');
  const bytes = await (await asset('web/wilga_en.wasm')).arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const { memory, alloc, phonemize, free_string } = instance.exports;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  function phonesFor(text) {
    const bytes = encoder.encode(text);
    const ptr = alloc(bytes.length);
    new Uint8Array(memory.buffer, ptr, bytes.length).set(bytes);
    const out = phonemize(ptr, bytes.length);
    try {
      const view = new Uint8Array(memory.buffer, out);
      const end = view.indexOf(0);
      if (end < 0) throw new Error('Unterminated Wilga frontend response');
      const result = JSON.parse(decoder.decode(view.subarray(0, end)));
      if (result.error) throw new Error(result.error);
      if (result.ids?.length < 3 || result.ids.length !== result.stress.length || result.ids.includes(4)) {
        throw new Error('Invalid or unknown Wilga phonemes');
      }
      return result;
    } finally { free_string(out); }
  }
  const engine = new Wilga('en', config, { phonemize: phonesFor });
  function auditPiece(text) {
    if (phonesFor(text).ids.length <= config.max_tokens - 12) return 1;
    const pieces = shorter(text);
    if (!pieces.length) throw new Error('Single word exceeds Wilga token budget');
    return pieces.reduce((sum, piece) => sum + auditPiece(piece), 0);
  }
  return {
    audit(text) { return sentences(finished(text), 'en').reduce((sum, piece) => sum + auditPiece(piece), 0); },
    async speak(text, infer) {
      engine.utterance = phones => infer(phones, { retryFrameOverflow: true });
      return [await engine.speak(text, { voice })];
    },
  };
}

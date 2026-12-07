import { phonemize } from '/runtimes/phonemizer/1.2.1/phonemizer.js';
import { normalizeEnglish } from '../cosyvoice3/text.mjs';
import { sentences } from '../tiny-voca/frontend.mjs';
import { openBrowserPython, fromPythonArray, toPythonFloat } from './browser-python.mjs';
import { startOnnxCpuWorker } from './onnx-cpu-worker.mjs';

const revision = '527f245a276a0eb42ea103a7a512bcfd771eb9b6';
const vocosRevision = '454a62c256d65e2afeb644d95e9fde16b09f590c';
const referenceRevision = '7367bcc33648be329bbef057cc97d0b83cadee11';
const promptPath = 'reference/LJ002-0250.wav';
const transcript = 'Their conduct too was orderly on the whole.';
const acousticChannels = 100;
const steps = 4;
const timeShift = 0.9;
const guidanceScale = 3;
const speed = 1;

async function tokenize(text, vocab) {
  const prepared = text.replace(/[‘’]/gu, "'").replace(/[“”]/gu, '"');
  const pieces = prepared.split(/([;:,.!?…"()—–]+)/u);
  const phones = [];
  for (const [index, piece] of pieces.entries()) {
    if (index % 2) {
      phones.push(piece);
    } else if (piece.trim()) {
      const spoken = (await phonemize(piece.trim(), 'en-us')).join(' ').normalize('NFC');
      if (!spoken.trim()) throw new Error('Missing English phonemes for ' + piece);
      phones.push(piece.replace(piece.trim(), spoken));
    } else {
      phones.push(piece);
    }
  }
  const result = [];
  for (const phone of phones.join('').replace(/\s+/gu, ' ').trim()) {
    if (vocab.has(phone)) result.push(BigInt(vocab.get(phone)));
    else if (/[\p{L}\p{N}]/u.test(phone)) throw new Error('LuxTTS vocabulary is missing phoneme ' + phone);
  }
  if (!result.length) throw new Error('Empty LuxTTS token sequence');
  return BigInt64Array.from(result);
}

function noise(length, tokens) {
  let state = 1;
  for (const token of tokens) state = Math.imul(state ^ Number(token), 16777619) >>> 0;
  const uniform = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return (state + 0.5) / 4294967296;
  };
  const values = new Float32Array(length);
  for (let index = 0; index < length; index += 2) {
    const radius = Math.sqrt(-2 * Math.log(uniform()));
    const theta = 2 * Math.PI * uniform();
    values[index] = radius * Math.cos(theta);
    if (index + 1 < length) values[index + 1] = radius * Math.sin(theta);
  }
  return values;
}

async function open({ asset, ort }) {
  const vocabText = new TextDecoder().decode(await asset('tokens.txt'));
  const vocab = new Map(vocabText.trimEnd().split(/\r?\n/u).map(line => {
    const [token, id] = line.split('\t');
    return [token, Number(id)];
  }));
  const promptTokens = await tokenize(transcript, vocab);
  const dsp = await fetch('/web/lux-tts/dsp.py');
  if (!dsp.ok) throw new Error('Unable to load browser LuxTTS audio processing');
  const py = await openBrowserPython(asset, [promptPath], await dsp.text());
  py.runPython(`reference_features, reference_rms = prompt_features('/model/${promptPath}')\n`
    + 'def conditioning(): return reference_features.ravel()');
  const readPrompt = py.globals.get('conditioning');
  const prompt = fromPythonArray(readPrompt);
  readPrompt.destroy();
  const promptRms = py.globals.get('reference_rms');
  const promptFrames = prompt.length / acousticChannels;
  const merge = py.globals.get('merge');

  async function session(path) {
    const graph = await asset(path);
    return ort.InferenceSession.create(new Uint8Array(graph), { executionProviders: ['wasm'] });
  }
  const textEncoder = await session('text_encoder_int8.onnx');
  const flowDecoder = await session('fm_decoder_int8.onnx');
  const vocos = await session('vocos.onnx');

  const scalar = value => new ort.Tensor('float32', Float32Array.of(value), []);
  const ids = values => new ort.Tensor('int64', values, [1, values.length]);
  const features = (values, frames) => new ort.Tensor('float32', values, [1, frames, acousticChannels]);
  const time = step => {
    const t = step / steps;
    return timeShift * t / (1 + (timeShift - 1) * t);
  };

  async function run(model, inputs, read) {
    let outputs;
    try {
      outputs = await model.run(inputs);
      return read(outputs);
    } finally {
      for (const tensor of Object.values(inputs)) tensor.dispose();
      for (const tensor of Object.values(outputs ?? {})) tensor.dispose();
    }
  }

  async function* synthesize(tokens) {
    // The exported encoder applies its speed to prompt and target frames together.
    // Keep the observed prompt duration and apply the released 1.3 multiplier to target frames.
    const targetSpeed = speed * 1.3;
    const encoderSpeed = (promptTokens.length + tokens.length)
      / (promptTokens.length + tokens.length / targetSpeed);
    const condition = await run(textEncoder, {
      tokens: ids(tokens), prompt_tokens: ids(promptTokens), speed: scalar(encoderSpeed),
      prompt_features_len: new ort.Tensor('int64', BigInt64Array.of(BigInt(promptFrames)), []),
    }, ({ text_condition: output }) => {
      const [batch, frames, channels] = output.dims;
      if (batch !== 1 || !frames || channels !== acousticChannels) {
        throw new Error('Unexpected LuxTTS text encoder output shape');
      }
      const result = new Float32Array(Math.max(frames, promptFrames + 16) * acousticChannels);
      result.set(output.data);
      const lastFrame = output.data.subarray((frames - 1) * acousticChannels);
      for (let frame = frames; frame < result.length / acousticChannels; frame++) {
        result.set(lastFrame, frame * acousticChannels);
      }
      return result;
    });
    const frames = condition.length / acousticChannels;
    const speech = new Float32Array(condition.length);
    speech.set(prompt);
    const latent = noise(condition.length, tokens);
    for (let step = 0; step < steps; step++) {
      const t = time(step);
      const delta = time(step + 1) - t;
      // The two reference anchors are x - t*v and x + (1-t)*v.
      // Their linear interpolation at the next timestep simplifies to this update.
      await run(flowDecoder, {
        t: scalar(t), x: features(latent, frames), text_condition: features(condition, frames),
        speech_condition: features(speech, frames), guidance_scale: scalar(guidanceScale),
      }, ({ v }) => {
        const velocity = v.data;
        for (let index = 0; index < latent.length; index++) latent[index] += delta * velocity[index];
      });
    }
    const outputFrames = frames - promptFrames;
    const mel = new Float32Array(outputFrames * acousticChannels);
    for (let channel = 0; channel < acousticChannels; channel++) {
      for (let frame = 0; frame < outputFrames; frame++) {
        mel[channel * outputFrames + frame] = latent[(frame + promptFrames) * acousticChannels + channel] / 0.1;
      }
    }
    const pcm = await run(vocos, {
      features: new ort.Tensor('float32', mel, [1, acousticChannels, outputFrames]),
    }, ({ audio_48k, audio_24k }) => {
      const full = toPythonFloat(py, audio_48k.data);
      const low = toPythonFloat(py, audio_24k.data);
      try { return fromPythonArray(merge, full, low, promptRms); }
      finally { full.destroy(); low.destroy(); }
    });
    if (!pcm.every(Number.isFinite) || !pcm.some(value => value !== 0)) {
      throw new Error('LuxTTS returned invalid audio');
    }
    yield pcm;
  }

  return {
    prepare: text => Promise.all(sentences(normalizeEnglish(text)).map(sentence => tokenize(sentence, vocab))),
    synthesize,
    async close() {
      merge.destroy();
      for (const model of [textEncoder, flowDecoder, vocos]) await model.release();
    },
  };
}

startOnnxCpuWorker({
  id: 'lux-tts-int8', revision, voice: 'LJSpeech LJ002-0250', precision: 'INT8 acoustic / FP32 Vocos',
  sampleRate: 48000, open,
  settings: {
    modelId: 'YatharthS/LuxTTS', modelRevision: revision, vocoderRevision: vocosRevision,
    referenceRevision, referenceClip: 'LJSpeech LJ002-0250', sampleRate: 48000,
    flowSteps: steps, timeShift, guidanceScale, speed, targetSpeechSpeedMultiplier: speed * 1.3,
    duration: 'Prompt-preserving ONNX duration calculation, with speed applied to target tokens',
    seed: 'Deterministic token-derived Box-Muller noise',
    frontend: 'Browser eSpeak NG en-us, benchmark English numeric normalization, sentence splitting',
    vocoder: 'ProgCat dual-rate Vocos ONNX, NumPy FFT interpolation and 12 kHz crossover in the browser',
  },
});

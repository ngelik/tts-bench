# Adding a model

Add a new model in its own code pull request before submitting ranked results.
Keep historical model IDs/configurations stable; a changed frontend, pronunciation
policy, precision or inference algorithm is a new disclosed configuration.

1. Record model/runtime/voice licenses and authoritative sources in
   `docs/LICENSING.md`. Do not copy unclear-license upstream code into this MIT
   repository. It can be fetched to the local ignored cache when permitted.
2. Add an `assets.lock.json` model entry with immutable revisions where available,
   exact SHA-256/byte counts, relative staging targets, runtime package/version,
   backend declarations and terms acknowledgment requirements. Hash-pin mutable
   upstream URLs too: if their content changes, fail instead of silently updating.
   For source-built assets that have no exact public URL, use a `generated`
   declaration with an artifact-relative path and explicit pinned build command
   and inputs. `assets fetch` must fail clearly when such bytes are absent;
   `assets import --source BUILD_ARTIFACT_DIR` stages them only after SHA-256 and
   size verification, and `assets verify` checks the staged bytes normally.
   Do not point a generated asset at a different upstream file or upload weights
   merely to make the URL field nonempty.
   Record evidence for the deployed parameter count in `lib/model-parameters.json`
   when establishing the warm schedule. Cite an immutable upstream source for the
   selected checkpoint or its logical tensor shapes. Identify which speech
   components are included and label exact counts, bounds or published estimates
   according to the evidence. A model name or quantized download size alone
   does not establish that the configuration exceeds one billion parameters.
3. Pin npm runtime dependencies in `package.json` and `package-lock.json`. Models
   are fetched explicitly; package install must not silently download weights.
4. Implement a browser adapter and register its factory in `web/bench.mjs`.
   Use a worker for blocking inference. All inference assets must resolve to the
   local origin. Text normalization and synthesis must run inside Chrome.
5. Add fixture/asset/adapter tests for actual risks, then run Chrome smoke tests
   for each supported backend and explicit incompatibility checks for others.
6. From a clean committed checkout, run the canonical full workload. Inspect
   PCM/audio and result evidence before submitting the result bundle.

## Browser adapter contract

The factory returns an object with these asynchronous methods:

```js
initialize({ backend, cache, probe, probeText })
generateChunk({ id, start, end, text, sha256 }, { onFirstPcm } = {})
dispose()
```

Initialization returns `backendEffective`, `voice`, `precision`, `settings`,
`capability: { gpuDispatchVerified, description }`, and optional GPU description.
An unavailable backend returns `status: "unsupported"` with a concrete `reason`.
Unexpected failures must throw rather than fabricate an incompatibility result.

A successful chunk returns `{ parts: Float32Array[], sampleRate,
completedChunkId }`. Resolve only once all requested audio is CPU-readable. Keep
source order and chunk identity; do not skip difficult words or source spans.
Call `onFirstPcm` when the first nonempty PCM block actually becomes available;
a dispatch submission or completed source chunk is a different boundary. The
harness validates finite PCM, coverage and sample rate after synthesis timing,
then joins, hashes and optionally encodes WAV outside the timer.

Dispose workers, sessions and GPU resources. The controller exercises a model
switch separately. Avoid model caches outside the supplied browser profile; a
cold profile must genuinely start without browser-cached model assets.

## Backend evidence

A `navigator.gpu` check or provider preference is insufficient. During `probe`,
perform a separate short synthesis and observe real compute dispatch from the
actual inference worker/device. Remove hooks before scored generation. Reject
software fallback adapters and reject a pure CPU path labeled GPU. Record CPU
preprocessing and allowed mixed WASM operators in settings/capability text.

The controller uses a separate profile initialization for capability probing,
then starts a fresh, uninstrumented engine for timing. Probe evidence and timing
configuration must refer to the same pinned implementation and assets. GPU-only
execution is not implied by the presence of dispatches. Do not report zero seconds for unsupported operators.

## Review evidence

Attach commands, machine/Chrome metadata, source commit, dependency/asset hashes,
voice/seed/precision settings, full warm-up and repetition receipts, failures,
output sample counts and audio digest. Compare only compatible protocols on the
same machine. A new adapter's speed says nothing about intelligibility until its
speech is reviewed. Contributor CI checks structure and arithmetic, not the
truthfulness of local hardware measurements.

## Piper en-GB trial adapter

The selected `piper-en-gb-southern-english-female-low` adapter uses the official
`rhasspy/piper-samples` frontend at the asset lock's pinned commit, fetched into
the ignored local asset cache. The pinned model JSON omits `phoneme_type`, while
the official frontend initializes eSpeak only when that field equals `espeak`.
The local response wrapper supplies `phoneme_type: "espeak"` for this legacy
config shape without changing the hash-pinned config bytes. Other explicit
phoneme types fail validation. The upstream frontend silently skips unmapped IPA
symbols, so the adapter wraps `phoneme_id_map` with a strict membership check that
throws on an unknown symbol. The adapter explicitly requests one-thread WASM,
passes the pinned config's length/noise scales to the raw-Float32 API, copies
CPU-readable PCM, and disposes captured tensors and the ONNX session. The GPU path must independently demonstrate compute dispatch.
The upstream eSpeak Emscripten factory also installs a worker-level `onmessage`
handler whenever it sees `WorkerGlobalScope`. The adapter keeps the real browser
worker environment, saves the benchmark RPC handler before the official
`setVoice` initialization, and restores that handler in `finally` before
receiving another benchmark request. The eSpeak `ready` message is ignored by the
RPC bridge because it has no request ID.

## Supertonic 3 adapter

The pinned official MIT browser helper supplies normalization, duration prediction, text encoding, eight-step latent denoising and waveform decoding. The browser profile selects the M3 (Robert) voice and an effective speed of 1.05 (the linked Space defaults to eight steps and converts speed 1.0 to 1.05). It passes the registered article’s language to the official text processor. The original English article uses `en`. Only the ORT execution provider differs between CPU/WASM and WebGPU. The official helper splits paragraphs within source spans. On the original English article, 93 benchmark spans produce 111 internal utterances and 18 internal 0.3-second gaps. This behavior and the official final-duration trim are preserved for both backends. See the adapter source/change notice for lifecycle integration. All four FP32 ONNX graphs and M3 voice style match the linked Space's asset object hashes. The public catalog includes ten preset voices and 31 languages. This profile bundles one voice. Use `npm run bench -- models --language TAG` to check a target language and the [multilingual guide](MULTILINGUAL.md) to select its article.

The sample-code repository was archived upstream; its pinned source remains available under MIT. Model revision and source revision are recorded separately. The model keeps its OpenRAIL-M terms. Smoke checks and genuine GPU dispatch are required before scored measurements; published scores do not inherit upstream speed claims.

Pinned demo control evidence: [default controls](https://huggingface.co/spaces/Supertone/supertonic-3/blob/4402acca094e2ff2b3dff446e0bf915f3fccc462/index.html) and [voice/speed mapping](https://huggingface.co/spaces/Supertone/supertonic-3/blob/4402acca094e2ff2b3dff446e0bf915f3fccc462/script.js). The benchmark retains the official helper's stochastic latent sampling; it does not claim bit-identical outputs across runs.

## Kokoro 82M, Kitten Nano 0.8 and MMS English

The 2026-11-10 discovery cohort is selected before performance measurement; see
[selection evidence](discovery/2026-11-10-selection.json). Its FP32 configurations
keep precision identical between CPU and GPU. These are configurations of the
models, not claims that FP32 is their smallest available download.

Kokoro uses the official `kokoro-js@1.2.1` readable source at its npm gitHead,
with Transformers.js 3.5.1. Local imports/voice paths and tensor cleanup are the
integration changes. Canonical whitespace is collapsed. Syllabic l/n/m from
browser eSpeak are explicitly expanded to schwa + consonant because Kokoro's
vocabulary lacks the combining syllabic mark. All other unknown phonemes fail;
inputs over 512 tokens fail instead of truncating. The canonical article's
maximum is 302 tokens after this normalization. The stream splitter is unused.
See [source/change notice](../web/kokoro/NOTICE.md).

Kitten has no verified official browser runtime for the selected 0.8 checkpoint.
The adapter ports the official ONNX call contract, uses browser eSpeak en-us,
reads the pinned uncompressed NumPy voice archive, selects Bella's style by
source text length and applies the official 0.8 speed prior and 5,000-sample tail
trim. It uses the official `clean_text=false` option; eSpeak handles original
numeric text. Unknown symbols fail instead of the Python helper's silent skips.
The article's maximum is 305 tokens. See [port notice](../web/kitten/NOTICE.md).

MMS uses the official Transformers.js VitsTokenizer and Hugging Face
maintainer's pinned Xenova export. Its VitsModel wrapper is replaced with a direct
ORT 1.23.2 call for both backends: the older bundled ORT failed its WebGPU
GatherND integer operator, while 1.23.2 passed actual browser synthesis. Tensor
names, graph, precision and tokenizer are unchanged. Its English vocabulary omits some digits;
the benchmark spells numeric values, times, percentages and dollar amounts before
standard tokenization. Every alphabetic article word is preserved by this step.
This is a disclosed frontend configuration, not a changed fixture. All 93 spans
pass browser tokenization with no unknown tokens; maximum length is 563, below
4,096. The exported inference graph is smaller than the training checkpoint.

All inference stays in dedicated Chrome workers. Each GPU path must demonstrate
actual dispatch in a separate untimed utterance and return CPU-readable PCM;
CPU preprocessing and runtime operator fallback are disclosed. Smoke and frontend
audits do not substitute for full scored article runs or listening evaluation.

## Sano Amy 1.46M

The official `sanotts-web@0.3.0` package performs G2P, duration prediction and
waveform generation in WebAssembly. Its browser helper expects script elements;
a narrow classic-worker bridge accepts only the two pinned, same-origin glue
scripts and restores the worker RPC handler after Emscripten initialization.
Explicit local `assetBase` and `voiceBase` disable upstream fallback downloads.
The selected Amy browser bundle is FP32 (5.82 MB core weights), even though the
family also advertises smaller FP16/quantized files. It uses en-us, 22,050 Hz,
and the pinned length scale 1.08. The 120-second per-span output capacity is
checked; the native runtime errors on overflow rather than truncating. The
worker rejects a G2P result at its 1,024-ID capacity. Worker termination releases
the official runtime's allocations because its wrapper has no dispose method.
Sano's official browser runtime has no WebGPU provider, reported as unsupported.

Reproduce the full text audit after fetching Kokoro, Kitten, MMS and Inflect assets:

```sh
node tools/check-text-frontends.mjs
```

This opens disposable headed Chrome, checks all 93 spans without neural
generation, rejects unknown/truncated text and external requests, and prints
maximum token lengths. It is an installation check, not a benchmark score.

## Inflect Micro v2

The author-packaged FP32 ONNX graphs use a duration stage followed by a waveform
decoder. The export's `SOURCE.json` identifies Robert Bak's conversion and base
weight SHA-256 `3eede065c9ccfa88ade0a5a9a5c23de34afcbbb32213e59aad44d5cf100fdee8`,
which also matches the selected current base repository's model.pth. The
converter's community browser implementation was reviewed as a cross-check;
this adapter ports the author's Python ONNX contract into the existing harness.
It retains the 280-character internal splitting, eSpeak punctuation/stress,
exact vocabulary/blank insertion, speed 1, variation 0.667, five-millisecond
edge fades and internal punctuation pauses. Seed zero resets per canonical
source span; internal pieces increment it. Mulberry32 + Box-Muller supplies
standard-normal noise and is explicitly not NumPy PCG64 bitwise parity.

A 97-case normalization check (all 93 source spans plus four edge cases) matches
upstream in 96 cases. The one intentional correction retains the word boundary
in `7:10 each`; the upstream regex joins `seven teneach`. All 93 spans pass real
browser phonemization without unknown symbols or truncation; maximum padded
input is 477 tokens. Duration and decoder outputs are CPU-readable, including
WebGPU intermediate readback. See [source/change notice](../web/inflect/NOTICE.md).

## Klein-TTS X1.5 Pro

No official browser runtime was verified. The adapter ports the pinned X1.5 Pro
ONNX graph contract from `@kleinml/kleintts@0.2.0` to ONNX Runtime Web 1.23.2.
Its English frontend adapts the package's Apache-2.0 Misaki port and pinned
dictionary, with the repository's same-origin browser eSpeak package for unknown
English words. Since that runtime emits no optional tie marks, explicit IPA
normalizations map affected diphthongs and affricates into the model's alphabet.
Unknown model symbols throw. Every phoneme sequence is validated against the
pinned vocabulary; if it exceeds 510 tokens, source words are split and
re-phonemized instead of silently truncating. This protects canonical text
coverage but can differ from the Node wrapper's frontend behavior. One-thread
WASM is used for CPU; WebGPU uses WebGPU with WASM fallback and must demonstrate
dispatch separately. G2P and output PCM readback include CPU work. See [source
and change notice](../web/klein/NOTICE.md).

## Sano Robot/MCU and experimental Trellis

These use unchanged official CPU/WASM binaries and the demo's 120-character internal pieces. Before scoring, [run the complete frontend audit](models/sano-robot-trellis.md) at the exact clean source; it verifies registered assets and binds all 93 spans to fixture/worker hashes. Robot performs one official ID G2P call per timed piece; its separate raw-IPA vocabulary audit is untimed. Trellis checks native token count, frame count and sample rate and copies waveform bytes before freeing the handle. Both preserve canonical source text and report GPU as unsupported in this official runtime.

## Kale TTS 1 Nano

The two registrations use the publisher's recommended exports. The CPU WASM
profile uses the 14,767,138-byte export with its INT8 sound generator and FP32
timing path. The WebGPU profile uses the 30,592,691-byte FP32 export. Both use
ONNX Runtime Web 1.31.1 with one WASM thread and select Kenzie (`s057b`) at
speed 1. The WebGPU profile places the six LSTM nodes on the CPU as in the
official wrapper and requires dispatch evidence from a separate untimed probe.
Report each export separately because precision changes with the provider.

The worker uses the [pinned official JS frontend](https://huggingface.co/KaleComputer/kale-tts-1-nano/blob/b6ce1887268c3667994fc3b0b2c82887c069915c/js/kale-tts.mjs)
for normalization, G2P, sentence splitting, tokenization, and style selection.
The worker owns the ONNX session and tensor lifetimes, waits for CPU-readable
24 kHz PCM, and retains the official `speak()` pause of 120 ms after each
utterance. After staging either profile, run `node tools/check-kale-frontend.mjs`
to verify the whole English fixture in headed Chrome. The audit checks that every
emitted utterance preserves its full IPA, numbers are expanded and the token IDs
contain every supported phoneme after the official Kokoro-native rules.

## NeuTTS

The English CPU profiles implement the [Neuphonic GGUF prompt and decoder interface](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py)
in a browser worker. Both use the published Q4_0 backbone and INT8 ONNX decoder.
The reference consists of the official Dave transcript and 372 pre-encoded
speech codes. The worker reads the raw integer member of the pinned archive
without executing Python or deserializing pickle. The benchmark spells numbers
with the shared MMS helper, retains punctuation and runs US English eSpeak NG
in the browser. Its pronunciation and seeded sampling may differ from Python.

After reviewing the [terms](LICENSING.md#neutts), select `nano` or `air` and run

```sh
profile=nano
model="neutts-$profile-q4"
npm run assets -- fetch --model "$model" --accept-license
npm run assets -- verify --model "$model" --accept-license
node tools/check-neutts-frontend.mjs "$profile"
npm run bench -- run --model "$model" --fixture english-20k-v1 --backend cpu --scenario offline --smoke --accept-license
```

The frontend check builds prompts for all 93 ordered spans. wllama uses six
CPU threads, zero GPU layers, a 2,048-token context and seed 42. The entire
speech sequence is sent to the four-thread WASM decoder as int32 codes.
The worker rejects length stops, unexpected symbols, invalid code ranges
and incorrect PCM lengths. It returns mono 24 kHz audio after each span.
No WebGPU profile is registered.

### Local NeuTTS 2E conversion

2E uses Emily's 402 reference codes, neutral speech, NFKC and straight quotes
with the pinned Qwen BPE tokenizer. It shares the CPU execution settings
and NeuCodec decoder above. Its input has no eSpeak preprocessing.
The source package matches the publisher's BF16 weights, tokenizer and
configuration. The builder uses GGUF's Qwen3 tensor mapping for all 310 tensors,
quantizes matrices to Q8_0, retains norms in FP32 and verifies the output hash.
This is a separate conversion from Neuphonic's GGUF packages.
Reproduce using Python 3.14 for conversion only after reviewing the terms.

```sh
python3 -m venv .cache/neuphonic/gguf-env
.cache/neuphonic/gguf-env/bin/python -m pip install gguf==0.19.0 numpy==2.5.5
.cache/neuphonic/gguf-env/bin/python tools/build-neutts-2e.py --accept-license
npm run assets -- fetch --model neutts-2e-local-q8 --accept-license
npm run assets -- verify --model neutts-2e-local-q8 --accept-license
node tools/check-neutts-frontend.mjs 2e
npm run bench -- run --model neutts-2e-local-q8 --backend cpu --scenario offline --smoke --accept-license
```

### Translated NeuTTS Nano articles

The French, German and Spanish profiles use Neuphonic Q8_0 weights from
public aoiandroid packages with matching publisher SHA-256 and size. English
Nano uses different Q4_0 weights. Keep their results in separate fixture groups.

| Profile | Fixture | eSpeak NG | Reference | Codes |
|---|---|---|---|---:|
| nano-french | fr-article-v1 | fr-fr | Juliette | 405 |
| nano-german | de-article-v1 | de | Greta | 199 |
| nano-spanish | es-es-article-v1 | es | Mateo | 318 |

The multilingual eSpeak NG 1.0.2 WebAssembly package handles numbers and
stress in the selected language. The worker keeps numeric separators within
groups, preserves sentence punctuation, removes language switch markers and
strips French syllable dashes. This browser implementation can differ from
the publisher's Python normalization. It uses the same six-thread wllama
and four-thread NeuCodec CPU settings as English.

Spanish v2 handles a normal stop with a single valid speech code. NeuCodec
would produce zero samples for that sequence. The adapter splits the original
span once at the sentence break nearest the midpoint in the middle half,
or the nearest whitespace there. It decodes both pieces in order, charges
all three calls to the original span and preserves the article boundaries.
Each piece must pass the original decoder checks. Invalid codes and token
limit stops still fail. The receipt records this policy in `settings.spanPolicy`.

Choose a profile and its fixture from the table. Review the
[terms](LICENSING.md#neutts) before acknowledging them.

```sh
profile=nano-french
fixture=fr-article-v1
model="neutts-$profile-q8"
npm run assets -- fetch --model "$model" --accept-license
npm run assets -- verify --model "$model" --accept-license
node tools/check-neutts-frontend.mjs "$profile"
npm run bench -- run --model "$model" --backend cpu --fixture "$fixture" --scenario offline --smoke --accept-license
```

## NeuTTS Mini 1

The CPU adapter runs Neuphonic's [C++ runtime](https://github.com/neuphonic/neutts/tree/4041ce56190932e061ba9103e3175ddc9f29e868/runtime)
in a Chrome worker. Review [the terms](LICENSING.md#neutts-mini-1) and obtain approved access to
[the pinned snapshot](https://huggingface.co/neuphonic/neutts-mini-1/tree/0d00c58515ae2063ef41a9781a64005a0bab6ed0).
Download the backbone and decoder Q8_0 GGUFs, LICENSE, THIRD_PARTY_NOTICES.md, licenses/Apache-2.0.txt
and the japanese directory, keeping the snapshot layout. No Core ML assets or cloning encoder are used.

Use Python 3.12+, CMake (tested with 4.3.2), Ninja, curl, a native C++ compiler and Emscripten 4.0.23
on PATH. The builder verifies the source archives, builds ICU's data packer on the host, embeds its
output as a C array for WebAssembly, and checks the complete local asset set against the lock
before staging it. The builder never reads account tokens. If a toolchain produces different bytes,
review and version the change before scoring. Keep the binaries in the ignored cache.

```sh
python3 tools/build-neutts-mini.py --snapshot "$MINI_SNAPSHOT" --accept-license
fixture=ja-article-v1
npm run assets -- verify --model neutts-mini-1 --fixture "$fixture" --accept-license
npm run bench -- run --model neutts-mini-1 --fixture "$fixture" --backend cpu --scenario offline --smoke --accept-license
```

Use the [same article and stock voice](MODEL_SUPPORT.md#neutts-mini-1) for the smoke and full warm run.
The adapter uses ggml CPU, SIMD, four requested inference threads, seed 42 per call and the
publisher's normaliser. It disables telemetry and the neural engine. For each fixed input chunk,
the timed path balances calls at word boundaries, preferring punctuation, to stay below the 30-second
limit. Maximum sizes are 160 UTF-16 units for Latin scripts, 76 for Korean, 54 for Japanese and
52 for Chinese. Truncation and empty output fail the run. The first PCM event comes from the native
stream callback. The original chunk ID is returned only after all its segments complete.

## Japanese WASM

Use the CPU backend and ja-article-v1 for both models. Stage each model with
`npm run assets -- fetch --model MODEL`, then verify with `assets verify`.
Add `--accept-license` for koyori-tts-nano after reading [the terms](LICENSING.md#koyori-tts-nano-20).
Both adapters use a single worker and return 24 kHz mono audio.

- `koyori-tts-nano` loads the official browser bundle. It reads phrases at
  punctuation, removes quotation marks and name separators, and groups kana
  into at most 28 mora units while keeping small kana and long marks attached.
  WASM rejects inputs over 64 phones. A disclosed kana reading of 1962–1974
  avoids a predicted long vowel after a nasal. PCM16 is divided by 32768.
- `chibi-tts-int4` uses chibi-runtime 0.6.0 with local voice and reader GGUFs,
  dictionary and the runtime's own SIMD selection. Speaker.speak returns one
  complete span with the built-in peak limiter. The adapter checks the returned
  utterances for lexical coverage and unknown phones.

Both normalize numbers, ranges, units and identifiers inside timed source spans.
Two boundaries divide 31,400 and A-17. Tests require that normalization across the
38 spans reassembles exactly as for the complete article. Reading correctness
and pronunciation still require human review. Neither runtime implements WebGPU.

## MeloTTS ONNX

The six melotts-onnx-* profiles use the 44.1 kHz MiaoMint FP32 graphs with
zeroed BERT inputs, four WASM threads, length 1, noise 0.667 and duration
noise 0.8. Graph noise is unseeded. The WebGPU configuration allows WASM
operators and requires observed dispatch during probe synthesis. The worker
performs all text processing and copies each waveform before tensor disposal.
It splits long phoneme arrays at a pause when possible, with a 155-phone cap.
The speech graph and all auxiliary assets are pinned separately for each locale.

English v2 uses the export dictionary with explicit readings for article names,
compounds and numbers. Mandarin uses longest matching Han dictionary entries.
Japanese uses chibi-yomi phonemes with a fixed base tone. Korean decomposes
Hangul and reduces final consonants to the export inventory. Spanish and French
use eSpeak NG IPA. These lightweight frontends can change pronunciation,
prosody and speed relative to the upstream Python pipeline. Timing a complete
article does not establish transcription accuracy or native voice quality.

## ChatTTS INT8, Chatterbox Multilingual V3 Q4 and F5-TTS ONNX

These adapters run custom browser inference. Results identify the pinned export,
voice conditioning, fixed input transformation, runtime and provider. They do
not establish parity with Python synthesis. All three use four WASM threads,
local assets and 24 kHz output. The GPU configurations permit WASM operators
and require a separate probe with actual hardware compute dispatch.

* ChatTTS uses the LiveBabel INT8 prefill, incremental decoder, DVAE and Vocos
  graphs. The official tokenizer frames the bundled normalized speaker and
  direct text with speed 5. Sampling uses four codebooks, temperature 0.3,
  top 20, repetition penalty 1.05 over 16 positions, and a fixed seed of 42
  per utterance. The two unavailable Han characters in 榅桲 are represented
  phonetically by 温坡. No refinement model runs. The inverse STFT uses a
  1,024 point periodic Hann window, hop 256 and centered overlap-add.
* Chatterbox uses the built-in speaker vectors from the V3 conversion and greedy
  decoding with repetition penalty 1.2. The v2 profile closes unfinished
  clauses with a period and prevents repeating a six-token speech sequence.
  After 600 tokens without a stop it discards that incomplete sequence and
  subdivides the same text once at half width for inputs of at least 12
  characters. All attempts count toward generation time. Failure to stop
  on a shorter piece fails the run. Input uses lowercase NFKD and language tags.
  Mandarin uses the upstream Cangjie table, Japanese uses chibi-yomi, Korean
  decomposes into Jamo. Russian stress and Hebrew diacritization are omitted.
  WebGPU applies to the transformer. Embeddings, S3Gen and Perth use WASM.
  The decoder receives three silence tokens after speech. Each utterance
  is trimmed to 960 samples per generated token excluding the final token,
  then passed through the Perth watermark graph before returning PCM.
  Profile v3 preserves v2 token generation and validates each decoder and
  watermark output. Only for non-finite PCM, it permits up to two more
  stochastic S3Gen decodes of the identical tokens within the timer. The
  first finite, watermarked waveform is used. Length errors, graph exceptions
  or three invalid waveforms fail the run. No samples are repaired or muted.
* F5-TTS uses CreativeHub008's three original-weight conversion graphs.
  Conditioning uses a 4.00-second prefix of the synthetic English a000 voice
  or a 4.84-second prefix of the synthetic Mandarin ZH_F1 voice. Source
  recordings are the previous independent Tiny Voca CPU clips bound in the
  asset manifest. The reference transcript overlaps the start of the article.
  The decoder removes the reference segment. Duration follows the ratio of
  UTF-8 byte lengths with speed 1. English uses the export character vocabulary,
  Mandarin uses pypinyin 0.55.0. Missing neutral readings of 个, 桲 and 夫
  use ge4, po2 and fu1. Fullwidth colons and semicolons map to ASCII
  colons and Chinese commas. The 31 transformer updates use the embedded
  schedule and initial noise is unseeded. Preprocessing and decoding use WASM.

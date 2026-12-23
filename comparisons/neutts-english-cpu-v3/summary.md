# native-benchmark-comparison

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Comparison of separate native harness runs.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| neutts-2e-local-q8 | cpu | measured | 1117.99 s | 1117.99–1117.99 s | 1 |
| neutts-air-q4 | cpu | measured | 1328.03 s | 1328.03–1328.03 s | 1 |
| neutts-nano-q4 | cpu | measured | 676.44 s | 676.44–676.44 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| neutts-2e-local-q8 | cpu | First completed source chunk | 13586.105 | ms | 1 |
| neutts-2e-local-q8 | cpu | First PCM block | 13586.090 | ms | 1 |
| neutts-2e-local-q8 | cpu | Generated audio | 1223.540 | s | 1 |
| neutts-2e-local-q8 | cpu | Generation / audio duration | 0.914 | ratio | 1 |
| neutts-air-q4 | cpu | First completed source chunk | 13587.785 | ms | 1 |
| neutts-air-q4 | cpu | First PCM block | 13587.775 | ms | 1 |
| neutts-air-q4 | cpu | Generated audio | 1262.600 | s | 1 |
| neutts-air-q4 | cpu | Generation / audio duration | 1.052 | ratio | 1 |
| neutts-nano-q4 | cpu | First completed source chunk | 7708.370 | ms | 1 |
| neutts-nano-q4 | cpu | First PCM block | 7708.360 | ms | 1 |
| neutts-nano-q4 | cpu | Generated audio | 1023.940 | s | 1 |
| neutts-nano-q4 | cpu | Generation / audio duration | 0.661 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| neutts-2e-local-q8 | cpu | 2256.82 | 2188 |
| neutts-air-q4 | cpu | 1870.25 | 2657 |
| neutts-nano-q4 | cpu | 2041.98 | 1353 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| neutts-2e-local-q8 | 4 | 1 | 1 (en) | Emily |
| neutts-air-q4 | Unknown | 1 | 1 (en) | Dave |
| neutts-nano-q4 | Unknown | 1 | 1 (en) | Dave |

English NeuTTS 2E with a local Q8\_0 conversion of the BF16 weights. The publisher lists Emily, Paul, Sophie and Steven. The browser benchmark stages only Emily, with neutral emotion. Sources: [1](https://huggingface.co/neuphonic/neutts-2e/tree/0117b26976a087d56358f0a85a10d81294d3c6eb), [2](https://huggingface.co/neuphonic/neucodec-onnx-decoder-int8/tree/d4b449d34211ffe3b5efc57fa464b37393f8ce7f), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/samples/emily.pt), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE), [6](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts_2e.py).


Pinned English Q4\_0 checkpoint with pre-encoded Dave reference. Reference-conditioned synthesis has no fixed speaker count. The benchmark selects only Dave in US English. Public Xybrid files match both publisher weight digests. Sources: [1](https://huggingface.co/neuphonic/neutts-air-q4-gguf/tree/eac191e03231319e2c12df8611171834ab83f194), [2](https://huggingface.co/neuphonic/neucodec-onnx-decoder-int8/tree/d4b449d34211ffe3b5efc57fa464b37393f8ce7f), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/samples/dave.pt), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE).


Pinned English Q4\_0 checkpoint with pre-encoded Dave reference. Reference-conditioned synthesis has no fixed speaker count. The benchmark selects only Dave in US English. Public Xybrid files match both publisher weight digests. Sources: [1](https://huggingface.co/neuphonic/neutts-nano-q4-gguf/tree/b5ef353abc40e5fc93f2363582408b6b31f58f3e), [2](https://huggingface.co/neuphonic/neucodec-onnx-decoder-int8/tree/d4b449d34211ffe3b5efc57fa464b37393f8ce7f), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/samples/dave.pt), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE).


![Generation chart](chart.svg)

- **neutts-2e-local-q8 / cpu**: wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM.
- **neutts-air-q4 / cpu**: wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM.
- **neutts-nano-q4 / cpu**: wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM.

Comparison of separate native run receipts; no repetitions were pooled.

Input: 2026-12-23t02-54-39-963z-neutts-2e-local-q8-cpu-warm-77cb7146

Input: 2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c

Input: 2026-12-23t04-16-42-947z-neutts-nano-q4-cpu-warm-70eaf40c

Read each source result for power, thermal, execution-order and other run-specific notes.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

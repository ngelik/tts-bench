# 2026-12-23t08-00-49-483z-neutts-nano-spanish-q8-cpu-warm-2b2d228b

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| neutts-nano-spanish-q8 | cpu | error | — | — | 0 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| neutts-nano-spanish-q8 | cpu | Unavailable | 0 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| neutts-nano-spanish-q8 | Unknown | 1 | 1 (es-ES) | Mateo |

Pinned Spanish Q8\_0 checkpoint with pre-encoded Mateo reference. Reference-conditioned synthesis has no fixed speaker count. The browser uses Mateo for the es-ES article. The public aoiandroid GGUF matches the Neuphonic SHA-256. Sources: [1](https://huggingface.co/neuphonic/neutts-nano-spanish-q8-gguf/tree/cc6803185bdaabb1e0e6ec4d47dfb2f3d0b44749), [2](https://huggingface.co/neuphonic/neucodec-onnx-decoder-int8/tree/d4b449d34211ffe3b5efc57fa464b37393f8ce7f), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/samples/mateo.pt), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE).


![Generation chart](chart.svg)

- **neutts-nano-spanish-q8 / cpu**: wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM. page.evaluate: Error: Invalid NeuCodec sequence     at worker.onmessage (http://127.0.0.1:62192/web/adapters/rpc-bridge.mjs:43:25)

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-23T08-00-48-566Z-e436e1ecba79; cell 1/1; source e1da29ceb3acddbacd4601fd7ed5647f03ef6c68; fixture es-es-article-v1 (es-ES, 22965 JavaScript characters, 105 spans); requested n=1; effective n=1; Sequential French, German and Spanish Nano Q8 CPU profiles in disposable headed Chrome. One excluded full warm-up and one timed article each. Other applications open, temperature uncontrolled. Power connection checked at launch.

RSS collector is Darwin libproc with executable SHA-256 5dc41d53e881573661624350de6c4dc1f8d3eac6ad390ec32c67fabf49152889.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

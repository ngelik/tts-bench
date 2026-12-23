# 2026-12-23t06-48-30-491z-neutts-nano-french-q8-cpu-warm-4f4de598

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| neutts-nano-french-q8 | cpu | measured | 1049.14 s | 1049.14–1049.14 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| neutts-nano-french-q8 | cpu | First completed source chunk | 9101.985 | ms | 1 |
| neutts-nano-french-q8 | cpu | First PCM block | 9101.975 | ms | 1 |
| neutts-nano-french-q8 | cpu | Generated audio | 1626.180 | s | 1 |
| neutts-nano-french-q8 | cpu | Generation / audio duration | 0.645 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| neutts-nano-french-q8 | cpu | 1907.96 | 2124 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| neutts-nano-french-q8 | Unknown | 1 | 1 (fr) | Juliette |

Pinned French Q8\_0 checkpoint with pre-encoded Juliette reference. Reference-conditioned synthesis has no fixed speaker count. The browser uses Juliette for the fr article. The public aoiandroid GGUF matches the Neuphonic SHA-256. Sources: [1](https://huggingface.co/neuphonic/neutts-nano-french-q8-gguf/tree/79ba1f67cba2ea3f25f428362f8392d51f92af2a), [2](https://huggingface.co/neuphonic/neucodec-onnx-decoder-int8/tree/d4b449d34211ffe3b5efc57fa464b37393f8ce7f), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/samples/juliette.pt), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE).


![Generation chart](chart.svg)

- **neutts-nano-french-q8 / cpu**: wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-23T06-48-29-599Z-730cce7dc82c; cell 1/1; source e1da29ceb3acddbacd4601fd7ed5647f03ef6c68; fixture fr-article-v1 (fr, 23757 JavaScript characters, 108 spans); requested n=1; effective n=1; Sequential French, German and Spanish Nano Q8 CPU profiles in disposable headed Chrome. One excluded full warm-up and one timed article each. Other applications open, temperature uncontrolled. Power connection checked at launch.

RSS collector is Darwin libproc with executable SHA-256 5dc41d53e881573661624350de6c4dc1f8d3eac6ad390ec32c67fabf49152889.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

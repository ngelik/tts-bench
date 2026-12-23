# 2026-12-23t19-44-38-747z-neutts-mini-1-cpu-warm-140f1a64

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| neutts-mini-1 | cpu | measured | 1077.27 s | 1077.27–1077.27 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| neutts-mini-1 | cpu | First completed source chunk | 10664.855 | ms | 1 |
| neutts-mini-1 | cpu | First PCM block | 227.470 | ms | 1 |
| neutts-mini-1 | cpu | Generated audio | 1613.360 | s | 1 |
| neutts-mini-1 | cpu | Generation / audio duration | 0.668 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| neutts-mini-1 | cpu | 913.54 | 2162 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| neutts-mini-1 | 22 | 9 | 9 | Rafael |

Mini 1 Q8\_0 stock voices, one per language. Voice cloning excluded.. Nine base languages. Spanish uses the es-ES article with Lucia \(Latin American Spanish\), Portuguese uses Rafael \(Brazil\), and Chinese uses Wei \(Mandarin, simplified script\). Locale tags identify articles. Sources: [1](https://huggingface.co/neuphonic/neutts-mini-1/tree/0d00c58515ae2063ef41a9781a64005a0bab6ed0), [2](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/voices/VOICES.md), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/runtime/THIRD_PARTY_NOTICES.md), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/voices/voices.json), [6](https://huggingface.co/datasets/google/fleurs), [7](https://creativecommons.org/licenses/by/4.0/), [8](https://creativecommons.org/licenses/by-sa/4.0/).


![Generation chart](chart.svg)

- **neutts-mini-1 / cpu**: ggml CPU only, streamed 24 kHz PCM via WebAssembly SIMD and pthreads.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-23T19-44-38-121Z-c26c2db0f408; cell 1/1; source d1041541f252a594af71e25adc275d2e52c9d7d2; fixture pt-br-article-v1 (pt-BR, 22164 JavaScript characters, 101 spans); requested n=1; effective n=1; Sequential Mini 1 CPU/WASM in disposable headed Chrome. One excluded full warm-up and one timed full article per language. Other applications open, temperature uncontrolled. Power checked at launch.

RSS collector is Darwin libproc with executable SHA-256 5dc41d53e881573661624350de6c4dc1f8d3eac6ad390ec32c67fabf49152889.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

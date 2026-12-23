# 2026-12-23t08-07-43-243z-neutts-nano-spanish-q8-cpu-warm-aab39667

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| neutts-nano-spanish-q8 | cpu | measured | 848.00 s | 848.00–848.00 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| neutts-nano-spanish-q8 | cpu | First completed source chunk | 10142.630 | ms | 1 |
| neutts-nano-spanish-q8 | cpu | First PCM block | 10142.620 | ms | 1 |
| neutts-nano-spanish-q8 | cpu | Generated audio | 1348.360 | s | 1 |
| neutts-nano-spanish-q8 | cpu | Generation / audio duration | 0.629 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| neutts-nano-spanish-q8 | cpu | 1971.85 | 1749 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| neutts-nano-spanish-q8 | Unknown | 1 | 1 (es-ES) | Mateo |

Pinned Spanish Q8\_0 checkpoint with pre-encoded Mateo reference. Reference-conditioned synthesis has no fixed speaker count. The browser uses Mateo for the es-ES article. The public aoiandroid GGUF matches the Neuphonic SHA-256. Sources: [1](https://huggingface.co/neuphonic/neutts-nano-spanish-q8-gguf/tree/cc6803185bdaabb1e0e6ec4d47dfb2f3d0b44749), [2](https://huggingface.co/neuphonic/neucodec-onnx-decoder-int8/tree/d4b449d34211ffe3b5efc57fa464b37393f8ce7f), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/samples/mateo.pt), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE).


![Generation chart](chart.svg)

- **neutts-nano-spanish-q8 / cpu**: wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-23T08-07-42-299Z-ef378cea213e; cell 1/1; source 6366f1e0fd16d79743d167fdaaa5c7346cabeb3a; fixture es-es-article-v1 (es-ES, 22965 JavaScript characters, 105 spans); requested n=1; effective n=1; Spanish v2 after a failed original warm-up. The single-token split policy includes the first call and both subcalls in the span timer. AC connected at launch. Other apps left open, thermal state uncontrolled. One full warm-up and one timed article.

RSS collector is Darwin libproc with executable SHA-256 5dc41d53e881573661624350de6c4dc1f8d3eac6ad390ec32c67fabf49152889.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

# 2026-12-23t03-31-57-464z-neutts-air-q4-cpu-warm-0823569c

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| neutts-air-q4 | cpu | measured | 1328.03 s | 1328.03–1328.03 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| neutts-air-q4 | cpu | First completed source chunk | 13587.785 | ms | 1 |
| neutts-air-q4 | cpu | First PCM block | 13587.775 | ms | 1 |
| neutts-air-q4 | cpu | Generated audio | 1262.600 | s | 1 |
| neutts-air-q4 | cpu | Generation / audio duration | 1.052 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| neutts-air-q4 | cpu | 1870.25 | 2657 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| neutts-air-q4 | Unknown | 1 | 1 (en) | Dave |

Pinned English Q4\_0 checkpoint with pre-encoded Dave reference. Reference-conditioned synthesis has no fixed speaker count. The benchmark selects only Dave in US English. Public Xybrid files match both publisher weight digests. Sources: [1](https://huggingface.co/neuphonic/neutts-air-q4-gguf/tree/eac191e03231319e2c12df8611171834ab83f194), [2](https://huggingface.co/neuphonic/neucodec-onnx-decoder-int8/tree/d4b449d34211ffe3b5efc57fa464b37393f8ce7f), [3](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/neutts/neutts.py), [4](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/samples/dave.pt), [5](https://github.com/neuphonic/neutts/blob/4041ce56190932e061ba9103e3175ddc9f29e868/LICENSE).


![Generation chart](chart.svg)

- **neutts-air-q4 / cpu**: wllama CPU with zero GPU layers, WebAssembly-only NeuCodec decoder, CPU-readable PCM.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-23T02-54-39-031Z-d566ea14077b; cell 2/3; source 850f36983f0d4d410d4b19cd74f07b4ae20ec113; fixture english-20k-v1 (en, 20000 JavaScript characters, 93 spans); requested n=1; effective n=1; AC power at start. Apps left open. Thermals uncontrolled. Order by SHA256(seed + model ID), seed ed87df5af04fba74c60cc334. One observation. Speech omissions heard in prior diagnostics. See docs/NEUTTS_RUN_NOTES.md.

RSS collector is Darwin libproc with executable SHA-256 5dc41d53e881573661624350de6c4dc1f8d3eac6ad390ec32c67fabf49152889.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

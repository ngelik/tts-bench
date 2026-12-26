# 2026-12-26t00-36-10-870z-koyori-tts-nano-cpu-warm-b290b2ee

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| koyori-tts-nano | cpu | measured | 12.37 s | 12.37–12.37 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| koyori-tts-nano | cpu | First completed source chunk | 326.765 | ms | 1 |
| koyori-tts-nano | cpu | First PCM block | 32.175 | ms | 1 |
| koyori-tts-nano | cpu | Generated audio | 1465.483 | s | 1 |
| koyori-tts-nano | cpu | Generation / audio duration | 0.008 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| koyori-tts-nano | cpu | 871.33 | 24 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| koyori-tts-nano | 1 | 1 | 1 (ja) | Koyori |

Japanese A34 with the bundled Koyori voice and browser kanji reader.. 24 kHz CPU WASM. The browser bundle includes the reader and executable. Finished narration for listening only. Sources: [1](https://github.com/yossy79/Koyori-TTS-Nano/blob/20dd6719bc9cc012eaf5203051fb491ab21a4272/speakers/koyori/MODEL_CARD.md), [2](https://github.com/yossy79/Koyori-TTS-Nano/blob/20dd6719bc9cc012eaf5203051fb491ab21a4272/speakers/koyori/NOTICE.md), [3](https://github.com/yossy79/Koyori-TTS-Nano/blob/20dd6719bc9cc012eaf5203051fb491ab21a4272/README.en.md).


![Generation chart](chart.svg)

- **koyori-tts-nano / cpu**: Single-threaded CPU WebAssembly, 24 kHz mono PCM.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-26T00-36-10-364Z-4911d13dccd8; cell 1/2; source 64d407d4deeb202d49d2b9b6c226b88dde3e51c9; fixture ja-article-v1 (ja, 8399 JavaScript characters, 38 spans); requested n=1; effective n=1; Sequential Japanese CPU/WASM, headed Chrome on AC, existing apps open, temperature uncontrolled. Each score follows a full excluded article with RSS sampling.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

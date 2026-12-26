# 2026-12-26t00-36-41-837z-chibi-tts-int4-cpu-warm-98e15605

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| chibi-tts-int4 | cpu | measured | 25.40 s | 25.40–25.40 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| chibi-tts-int4 | cpu | First completed source chunk | 700.355 | ms | 1 |
| chibi-tts-int4 | cpu | First PCM block | 700.290 | ms | 1 |
| chibi-tts-int4 | cpu | Generated audio | 1351.872 | s | 1 |
| chibi-tts-int4 | cpu | Generation / audio duration | 0.019 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| chibi-tts-int4 | cpu | 873.90 | 50 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| chibi-tts-int4 | 2 | 2 | 1 (ja) | yamato |

Japanese chibi-tts INT4 with chibi-yomi INT4 and the official runtime dictionary.. 24 kHz CPU WASM. Bundled yamato and mio voices. The benchmark selects yamato. Sources: [1](https://huggingface.co/simulacra-inc/chibi-tts/tree/f1d97065f3bd87586e2af41aef24e9acc8569c95), [2](https://huggingface.co/simulacra-inc/chibi-yomi/tree/d76d99c3c193db5bdd3086cb1723e80fb70749fd), [3](https://github.com/simulacra-inc/chibi-runtime/tree/5108208f8384fe90f5bcc4cec58a6d9a9b08fb5d).


![Generation chart](chart.svg)

- **chibi-tts-int4 / cpu**: Single-threaded CPU WebAssembly, 24 kHz mono PCM.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-26T00-36-10-364Z-4911d13dccd8; cell 2/2; source 64d407d4deeb202d49d2b9b6c226b88dde3e51c9; fixture ja-article-v1 (ja, 8399 JavaScript characters, 38 spans); requested n=1; effective n=1; Sequential Japanese CPU/WASM, headed Chrome on AC, existing apps open, temperature uncontrolled. Each score follows a full excluded article with RSS sampling.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

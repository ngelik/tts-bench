# 2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.108

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| sano-web-german-tiny | cpu | measured | 145.87 s | 145.87–145.87 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| sano-web-german-tiny | cpu | First completed source chunk | 1191.175 | ms | 1 |
| sano-web-german-tiny | cpu | First PCM block | 623.660 | ms | 1 |
| sano-web-german-tiny | cpu | Generated audio | 1046.872 | s | 1 |
| sano-web-german-tiny | cpu | Generation / audio duration | 0.139 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| sano-web-german-tiny | cpu | 664.32 | 313 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| sano-web-german-tiny | 1 | 1 | 1 (de) | Sano german-tiny |

Pinned german-tiny classic voice only. CPU/WASM; voice frontend and locale taken from the pinned metadata. No GPU backend. Sources: [1](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/voices/german-tiny/meta.json), [2](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/index.html).


![Generation chart](chart.svg)

- **sano-web-german-tiny / cpu**: Pinned Sano classic CPU WebAssembly; no GPU dispatch.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Sequential CPU campaign on AC at start. Order 21/38 by size group then SHA256 of sanoTTS-f6530fa-20261215\|model ID. Other applications open, background CPU load variable. One observation.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

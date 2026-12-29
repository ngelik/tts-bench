# 2026-12-29t07-45-47-615z-chatterbox-v3-q4-cpu-warm-bb694b27

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| chatterbox-v3-q4 | cpu | measured | 15342.04 s | 15342.04–15342.04 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| chatterbox-v3-q4 | cpu | First completed source chunk | 466973.810 | ms | 1 |
| chatterbox-v3-q4 | cpu | First PCM block | 59940.925 | ms | 1 |
| chatterbox-v3-q4 | cpu | Generated audio | 1347.760 | s | 1 |
| chatterbox-v3-q4 | cpu | Generation / audio duration | 11.383 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| chatterbox-v3-q4 | cpu | 3696.13 | 28406 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| chatterbox-v3-q4 | Unknown | 1 | 23 | Resemble built-in V3 |

Built-in Resemble speaker. Custom greedy decoding and mandatory Perth watermark. Pinned browser profile only. The upstream Malay language has no registered article.. Generated benchmark samples only. Browser decoding and preprocessing are specific to the registered profile. Sources: [1](https://huggingface.co/avraham123/tale-me-chatterbox-v3-browser/tree/33e0ac0f367f1d4ad4313ff4e14b20d58b277483), [2](https://huggingface.co/ResembleAI/chatterbox/tree/5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18).


![Generation chart](chart.svg)

- **chatterbox-v3-q4 / cpu**: Four-thread WASM, local browser preprocessing and PCM readback.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-29T07-45-46-583Z-696aa409693f; cell 1/1; source 905aeaad5e2985fce3e4e3e4b32b5159ce76fb50; fixture zh-hans-article-v1 (zh-Hans, 6570 JavaScript characters, 30 spans); requested n=1; effective n=1; Headed Google Chrome in a disposable profile. Sequential on Apple M1 Pro with normal desktop apps open. Temperature uncontrolled. Four WASM threads. Full excluded warm-up sampled for RSS, then one timed article. Browser configuration documented in the model registration.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

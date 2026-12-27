# 2026-12-27t02-54-15-087z-chatterbox-v3-q4-cpu-warm-7c8ff02c

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| chatterbox-v3-q4 | cpu | error | — | — | 0 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| chatterbox-v3-q4 | cpu | 1365.25 | 28136 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| chatterbox-v3-q4 | Unknown | 1 | 23 | Resemble built-in V3 |

Built-in Resemble speaker. Custom greedy decoding and mandatory Perth watermark. Pinned browser profile only. The upstream Malay language has no registered article.. Generated benchmark samples only. Browser decoding and preprocessing are specific to the registered profile. Sources: [1](https://huggingface.co/avraham123/tale-me-chatterbox-v3-browser/tree/33e0ac0f367f1d4ad4313ff4e14b20d58b277483), [2](https://huggingface.co/ResembleAI/chatterbox/tree/5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18).


![Generation chart](chart.svg)

- **chatterbox-v3-q4 / cpu**: Four-thread WASM, local browser preprocessing and PCM readback. page.evaluate: Error: Generated PCM is empty or contains a non-finite sample.     at Object.generate (http://127.0.0.1:58439/web/bench.mjs:524:25)     at async <anonymous>:381:23

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-27T02-54-14-054Z-2ed52dde0876; cell 1/1; source 8d7f6c40f9e212976a87cc048a28ed3afee09986; fixture english-20k-v1 (en, 20000 JavaScript characters, 93 spans); requested n=1; effective n=1; Headed Google Chrome in a disposable profile. Sequential on Apple M1 Pro with normal desktop apps open. Temperature uncontrolled. Four WASM threads. Full excluded warm-up sampled for RSS, then one timed article. Browser configuration documented in the model registration.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

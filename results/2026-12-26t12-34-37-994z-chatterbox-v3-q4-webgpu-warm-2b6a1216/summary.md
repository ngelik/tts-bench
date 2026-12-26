# 2026-12-26t12-34-37-994z-chatterbox-v3-q4-webgpu-warm-2b6a1216

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| chatterbox-v3-q4 | webgpu | measured | 6257.55 s | 6257.55–6257.55 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| chatterbox-v3-q4 | webgpu | First completed source chunk | 68191.135 | ms | 1 |
| chatterbox-v3-q4 | webgpu | First PCM block | 19892.725 | ms | 1 |
| chatterbox-v3-q4 | webgpu | Generated audio | 1123.480 | s | 1 |
| chatterbox-v3-q4 | webgpu | Generation / audio duration | 5.570 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| chatterbox-v3-q4 | webgpu | 1189.27 | 17045 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| chatterbox-v3-q4 | Unknown | 1 | 23 | Resemble built-in V3 |

Built-in Resemble speaker. Custom greedy decoding and mandatory Perth watermark. Pinned browser profile only. The upstream Malay language has no registered article.. Generated benchmark samples only. Browser decoding and preprocessing are specific to the registered profile. Sources: [1](https://huggingface.co/avraham123/tale-me-chatterbox-v3-browser/tree/33e0ac0f367f1d4ad4313ff4e14b20d58b277483), [2](https://huggingface.co/ResembleAI/chatterbox/tree/5bb1f6ee58e50c3b8d408bc82a6d3740c2db6e18).


![Generation chart](chart.svg)

- **chatterbox-v3-q4 / webgpu**: 193026 probe dispatches, mixed WebGPU and WASM with browser-side preprocessing and PCM readback.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-26T12-34-36-543Z-d30469e24c02; cell 1/1; source 8d7f6c40f9e212976a87cc048a28ed3afee09986; fixture english-20k-v1 (en, 20000 JavaScript characters, 93 spans); requested n=1; effective n=1; Headed Google Chrome in a disposable profile. Sequential on Apple M1 Pro with normal desktop apps open. Temperature uncontrolled. Four WASM threads. Full excluded warm-up sampled for RSS, then one timed article. Browser configuration documented in the model registration.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

# 2026-12-26t17-01-20-150z-chattts-int8-webgpu-warm-1e83d5d3

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| chattts-int8 | webgpu | measured | 8209.50 s | 8209.50–8209.50 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| chattts-int8 | webgpu | First completed source chunk | 72240.925 | ms | 1 |
| chattts-int8 | webgpu | First PCM block | 20735.265 | ms | 1 |
| chattts-int8 | webgpu | Generated audio | 1198.389 | s | 1 |
| chattts-int8 | webgpu | Generation / audio duration | 6.850 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| chattts-int8 | webgpu | 828.55 | 15632 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| chattts-int8 | Unknown | 1 | 2 (en, zh-Hans) | LiveBabel bundled speaker |

Bundled LiveBabel speaker, direct speech prompts with no text refinement. Pinned browser profile only. English and Mandarin.. Generated benchmark samples only. Browser decoding and preprocessing are specific to the registered profile. Sources: [1](https://huggingface.co/XHxiehuan/LiveBabel-ChatTTS-ONNX/tree/f5172704b11e0861b02833904720fd01d259ee3e), [2](https://huggingface.co/2Noise/ChatTTS/tree/1a3c04a8b0651689bd9242fbb55b1f4b5a9aef84).


![Generation chart](chart.svg)

- **chattts-int8 / webgpu**: 853367 probe dispatches, mixed WebGPU and WASM with browser-side preprocessing and PCM readback.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-26T17-01-19-042Z-c0c13bac644d; cell 1/1; source 27e899b8024c48addb9b9039aa07b9475a7729a3; fixture english-20k-v1 (en, 20000 JavaScript characters, 93 spans); requested n=1; effective n=1; Headed Google Chrome in a disposable profile. Sequential on Apple M1 Pro with normal desktop apps open. Temperature uncontrolled. Four WASM threads. Full excluded warm-up sampled for RSS, then one timed article. Browser configuration documented in the model registration.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

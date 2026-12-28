# 2026-12-27t20-28-56-106z-f5-tts-onnx-webgpu-warm-7a5c8a79

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| f5-tts-onnx | webgpu | measured | 8599.07 s | 8599.07–8599.07 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| f5-tts-onnx | webgpu | First completed source chunk | 325944.760 | ms | 1 |
| f5-tts-onnx | webgpu | First PCM block | 36497.510 | ms | 1 |
| f5-tts-onnx | webgpu | Generated audio | 1171.595 | s | 1 |
| f5-tts-onnx | webgpu | Generation / audio duration | 7.340 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| f5-tts-onnx | webgpu | 1068.19 | 16725 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| f5-tts-onnx | Unknown | 0 | 2 (en, zh-Hans) | Tiny Voca Mandarin ZH_F1 |

Reference-conditioned speech with a synthetic Tiny Voca prefix from the corresponding locale. Pinned browser profile only. English and Mandarin.. Generated benchmark samples only. Browser decoding and preprocessing are specific to the registered profile. Sources: [1](https://huggingface.co/CreativeHub008/F5TTS-onnx/tree/42ca9ce72c336f113e80b4f5a8460f26aeac064c), [2](https://huggingface.co/SWivid/F5-TTS/tree/84e5a410d9cead4de2f847e7c9369a6440bdfaca), [3](https://raw.githubusercontent.com/ngelik/tts-bench/15c2bb8aba47ba511f44056f8a04e2c29f9c4a77/audio/samples/2026-12-07t12-58-01-698z-tiny-voca-english-cpu-warm-e03cae53--tiny-voca-english--cpu.wav), [4](https://raw.githubusercontent.com/ngelik/tts-bench/15c2bb8aba47ba511f44056f8a04e2c29f9c4a77/audio/samples/2026-12-07t23-44-58-544z-tiny-voca-zh-xiaoliukuailiu-cpu-warm-f7f707ec--tiny-voca-zh-xiaoliukuailiu--cpu.wav).


![Generation chart](chart.svg)

- **f5-tts-onnx / webgpu**: 355260 probe dispatches, mixed WebGPU and WASM with browser-side preprocessing and PCM readback.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-27T20-28-54-804Z-5f00e6910953; cell 1/1; source 27e899b8024c48addb9b9039aa07b9475a7729a3; fixture zh-hans-article-v1 (zh-Hans, 6570 JavaScript characters, 30 spans); requested n=1; effective n=1; Headed Google Chrome in a disposable profile. Sequential on Apple M1 Pro with normal desktop apps open. Temperature uncontrolled. Four WASM threads. Full excluded warm-up sampled for RSS, then one timed article. Browser configuration documented in the model registration.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

# 2026-12-26t02-30-18-977z-melotts-onnx-en-webgpu-warm-4bc37f38

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| melotts-onnx-en | webgpu | error | — | — | 0 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| melotts-onnx-en | webgpu | Unavailable | 0 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| melotts-onnx-en | Unknown | Unknown | 1 (en) | unknown |

English v2 ONNX export only. The benchmark selects speaker ID 0.. BERT embeddings are zeroed by the exporter. The exporter README and metadata disagree on speaker count. Sources: [1](https://huggingface.co/MiaoMint/MeloTTS-ONNX/tree/7a50512ba14a067701943e18b6636a6a18e7c69a/onnx_exports/en_v2), [2](https://huggingface.co/MiaoMint/MeloTTS-ONNX/blob/7a50512ba14a067701943e18b6636a6a18e7c69a/export-onnx.py), [3](https://github.com/myshell-ai/MeloTTS).


![Generation chart](chart.svg)

- **melotts-onnx-en / webgpu**: Capability probe has not completed. page.evaluate: Error: Unexpected MeloTTS language     at worker.onmessage (http://127.0.0.1:64200/web/adapters/rpc-bridge.mjs:43:25)

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-26T02-30-18-328Z-81fea5d9b2cb; cell 1/1; source daadf860bf6d682fa9f0a56665a002a8bb19a4c4; fixture english-20k-v1 (en, 20000 JavaScript characters, 93 spans); requested n=1; effective n=1; Headed Google Chrome in a disposable profile. Sequential on Apple M1 Pro with normal desktop apps open. Temperature uncontrolled. Four WASM threads. Full excluded warm-up sampled for RSS, then one timed article. Browser configuration documented in the model registration.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

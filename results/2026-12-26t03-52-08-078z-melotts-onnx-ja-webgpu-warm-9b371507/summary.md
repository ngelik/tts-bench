# 2026-12-26t03-52-08-078z-melotts-onnx-ja-webgpu-warm-9b371507

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.113

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| melotts-onnx-ja | webgpu | measured | 119.35 s | 119.35–119.35 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| melotts-onnx-ja | webgpu | First completed source chunk | 3173.435 | ms | 1 |
| melotts-onnx-ja | webgpu | First PCM block | 1033.025 | ms | 1 |
| melotts-onnx-ja | webgpu | Generated audio | 1485.497 | s | 1 |
| melotts-onnx-ja | webgpu | Generation / audio duration | 0.080 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| melotts-onnx-ja | webgpu | 2279.00 | 238 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| melotts-onnx-ja | 1 | 1 | 1 (ja) | Japanese #0 |

Japanese ONNX export only. The benchmark selects speaker ID 0.. BERT embeddings are zeroed by the exporter. One selected preset. Sources: [1](https://huggingface.co/MiaoMint/MeloTTS-ONNX/tree/7a50512ba14a067701943e18b6636a6a18e7c69a/onnx_exports/ja), [2](https://huggingface.co/MiaoMint/MeloTTS-ONNX/blob/7a50512ba14a067701943e18b6636a6a18e7c69a/export-onnx.py), [3](https://github.com/myshell-ai/MeloTTS).


![Generation chart](chart.svg)

- **melotts-onnx-ja / webgpu**: 7684 WebGPU dispatches during probe with WASM operators and CPU frontend.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-12-26T03-52-07-425Z-c5fc19b87aa4; cell 1/1; source a7796373066b08100752449f8437157f9d52a84c; fixture ja-article-v1 (ja, 8399 JavaScript characters, 38 spans); requested n=1; effective n=1; Headed Google Chrome in a disposable profile. Sequential on Apple M1 Pro with normal desktop apps open. Temperature uncontrolled. Four WASM threads. Full excluded warm-up sampled for RSS, then one timed article. Browser configuration documented in the model registration.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

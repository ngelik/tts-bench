# 2026-11-30t22-42-04-828z-kokoro-82m-webgpu-warm-b7ad55a4

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.37

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| kokoro-82m | webgpu | measured | 311.84 s | 311.84–311.84 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| kokoro-82m | webgpu | First completed source chunk | 2948.520 | ms | 1 |
| kokoro-82m | webgpu | First PCM block | 2948.510 | ms | 1 |
| kokoro-82m | webgpu | Generated audio | 1364.800 | s | 1 |
| kokoro-82m | webgpu | Generation / audio duration | 0.228 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| kokoro-82m | webgpu | 500.85 | 625 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| kokoro-82m | 54 | 8 | 8 | Kokoro Spanish (Spain) (ef_dora) |

Kokoro v1.0 preset catalog and benchmark asset registrations. 54 named preset voices across 8 languages \(English has US/GB accents\). The export includes an af.bin alias. The benchmark locks one preset per enabled locale: af\_heart, ef\_dora, ff\_siwis, hf\_alpha, if\_sara, jf\_alpha, pf\_dora and zf\_xiaobei. See each receipt for its actual tested frontend and preset. Sources: [1](https://huggingface.co/hexgrad/Kokoro-82M/blob/f3ff3571791e39611d31c381e3a41a3af07b4987/VOICES.md).


![Generation chart](chart.svg)

- **kokoro-82m / webgpu**: Observed 2088 dispatches in separate untimed synthesis. CPU preprocessing and possible WASM operators; CPU-readable output. Hooks removed before timing.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-11-30T22-42-03-884Z-cbcf18a26ce6; cell 1/1; source 08d3435333dfbd03cc69c96cf706a2cd183abf4d; fixture es-es-article-v1 (es-ES, 22965 JavaScript characters, 105 spans); requested n=1; effective n=1; Native arm64 Apple M1 Pro MacBook Pro with 8 CPU cores and 16 GiB RAM on AC power. One route at a time in disposable headed Chrome. Warm v3 samples Chrome process-tree RSS at 500 ms during the excluded full article only; the scored article is unsampled.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

# 2026-11-29t14-45-53-885z-ming-3.0-tts-0.5b-fusor-mix-cpu-cpu-warm-df33cbd7

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 158.0.8127.37

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| ming-3.0-tts-0.5b-fusor-mix-cpu | cpu | measured | 973.82 s | 973.82–973.82 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| ming-3.0-tts-0.5b-fusor-mix-cpu | cpu | First completed source chunk | 31894.320 | ms | 1 |
| ming-3.0-tts-0.5b-fusor-mix-cpu | cpu | First PCM block | 755.875 | ms | 1 |
| ming-3.0-tts-0.5b-fusor-mix-cpu | cpu | Generated audio | 1078.600 | s | 1 |
| ming-3.0-tts-0.5b-fusor-mix-cpu | cpu | Generation / audio duration | 0.903 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| ming-3.0-tts-0.5b-fusor-mix-cpu | cpu | 1942.55 | 1956 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| ming-3.0-tts-0.5b-fusor-mix-cpu | 117 | 7 | 7 | US_James built-in English voice (target language: Chinese) |

Named presets in the base Ming checkpoint cookbook. The Fusor browser runtime bundles seven and the benchmark selects US\_James.. Five English and two Chinese voice presets are enumerated by the pinned WASM voices\(\) export. The base checkpoint supports seven languages. Only English is evaluated. Sources: [1](https://github.com/inclusionAI/Ming-3.0-tts/blob/e999c39fa676722aaa9ea29b5aa19a90525b271f/cookbooks/instruction_en.md#built-in-premium-voices), [2](https://huggingface.co/fusorlabs/ming-3.0-tts-0.5b-web/blob/62588575d91dceb33822fe1e3925e748393c6b3e/README.md), [3](https://huggingface.co/spaces/fusorlabs/ming-wasm/tree/bdf46b41e966340f398fdd82d3ca64f4058ad892/engine/dist/web-threaded-relaxed), [4](https://github.com/fusor-rs/ming-wasm/blob/bcbcf268f6b32db48c075aec94f3b7ff59208085/README.md).


![Generation chart](chart.svg)

- **ming-3.0-tts-0.5b-fusor-mix-cpu / cpu**: Pinned Fusor web-threaded-relaxed WebAssembly runtime initialized with 6 compute threads. A separate untimed synthesis probe returned finite PCM.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Campaign 2026-11-29T14-45-51-644Z-b8ae671a396e; cell 1/1; source f1d0d139c841b533173312c41ab0fb8ce3c35be7; fixture zh-hans-article-v1 (zh-Hans, 6570 JavaScript characters, 30 spans); requested n=1; effective n=1; Native arm64 Apple M1 Pro MacBook Pro with 8 CPU cores and 16 GiB RAM on AC power. One route at a time in disposable headed Chrome. Warm v3 samples Chrome process-tree RSS at 500 ms during the excluded full article only; the scored article is unsampled.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

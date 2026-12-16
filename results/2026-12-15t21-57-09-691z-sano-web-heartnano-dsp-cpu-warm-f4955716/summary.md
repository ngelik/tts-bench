# 2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716

MacBook Pro (Apple M1 Pro, 16 GB) · Apple M1 Pro · Google Chrome 159.0.8154.59

Protocol: **browser-tts-warm-v3**, scenario **warm**. Native harness run.

First source-chunk request through final CPU-readable PCM; excludes initialization, validation, hashing, WAV encoding and save. Optional articleCallPeakRssBytes spans the entire browser call including post-timer validation/export.

| Model | Requested backend | Status | Median | Min–max | Runs |
|---|---|---|---:|---:|---:|
| sano-web-heartnano-dsp | cpu | measured | 26.61 s | 26.61–26.61 s | 1 |

Additional metrics (median of available observations; scopes are distinct):

| Model | Backend | Metric | Median | Unit | n |
|---|---|---|---:|---|---:|
| sano-web-heartnano-dsp | cpu | First completed source chunk | 303.880 | ms | 1 |
| sano-web-heartnano-dsp | cpu | First PCM block | 83.305 | ms | 1 |
| sano-web-heartnano-dsp | cpu | Generated audio | 1339.883 | s | 1 |
| sano-web-heartnano-dsp | cpu | Generation / audio duration | 0.020 | ratio | 1 |

Chrome process-tree RSS during the excluded full-article warm-up. The scored article runs without RSS sampling.

| Model | Backend | Mean RSS (MB) | Samples |
|---|---|---:|---:|
| sano-web-heartnano-dsp | cpu | 888.74 | 54 |

Model support (catalog capability, not coverage of this run):

| Model | Supported voices | Bundled voices | Languages | Tested voice |
|---|---:|---:|---|---|
| sano-web-heartnano-dsp | 1 | 1 | 1 (en) | heart-nano 104k |

Pinned heartnano-dsp browser voice. Official int8 front, FP32 harmonic-plus-noise DSP decoder; JavaScript synthesis and eSpeak WASM frontend on CPU. Sources: [1](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/voices/heartnano-dsp/meta.json), [2](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/voices/heartnano-dsp/README.md).


![Generation chart](chart.svg)

- **sano-web-heartnano-dsp / cpu**: Official JavaScript synthesis and WebAssembly phonemization on CPU.

Capability checks run separately before timing. GPU dispatch does not imply GPU-exclusive execution.

Raw WAV is saved locally; opt-in audio publication is separate from timing and automatic result submission.

Sequential CPU campaign on AC at start. Order 8/38 by size group then SHA256 of sanoTTS-f6530fa-20261215\|model ID. Other applications open, background CPU load variable. One observation.

RSS collector is Darwin libproc with executable SHA-256 bc1fd548207f811030746fc27da924bbf0099822c4fbe9e7a9e66bb1cc702d33.

Warm v3 samples 500 ms Chrome process-tree RSS only during the excluded full-article warm-up; the single scored article runs with RSS sampling disabled.

Different protocols, fixtures, settings or machines must not be pooled into a speedup ranking. This report does not rate speech quality.

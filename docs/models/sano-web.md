# Ampixa sanoTTS browser coverage

The [live demo](https://ampixa.github.io/sanoTTS/) matched the [pinned HTML](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/index.html#L675-L795)
on December 15, 2026. Its picker lists 44 options in 17 languages, including Polish
and the English 26k HFC voice. The [project README](https://github.com/Ampixa/sanoTTS/tree/f6530fa957464dcf6960479fa1ab383f5c041f5d)
describes several other distributions. The Python-only 888k Heart announcement
does not change the browser's [2,272,145-parameter Heart](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/voices/heart/meta.json).
Old directories and sample files do not count as additional picker entries.

Both [tts.ampixa.com](https://tts.ampixa.com/sanoTTS) and
[ampixa.com/sanotts](https://ampixa.com/sanotts/) redirected to
[Ampixa Playground](https://ampixa.com/playground/#/sanotts). Its
[browser catalog](https://ampixa.com/playground/assets/index-CfnzamqM.js)
listed the same 44 choices, with `heartnano` loading `heartnano-dsp`.
The timings below use local copies of the pinned GitHub files in Chrome.
They exclude public site latency. [Hugging Face](https://huggingface.co/ampixa/sanoTTS)
distributes packages and samples. The [Japanese community port](https://ayutaz.github.io/sanoTTS-jp/)
is maintained separately and is outside Ampixa's picker.

| Language | Already measured by voice and size | Added browser keys |
|---|---|---|
| English | Amy classic, HFC classic, Kristin classic, MCU, Trellis, Heart 2.27M | amy-nano, hfc-nano, kristin-nano, en-hfc-26k, heartnano-dsp |
| Arabic | None | arabic |
| Mandarin Chinese | None | chinese-xiaoya |
| Czech | None | czech, czech-tiny |
| French | None | french, french-nano |
| German | None | german, german-tiny, german-nano |
| Hindi | None | hindi, hindi-nano |
| Indonesian | None | indonesian, indonesian-nano |
| Italian | None | italian, italian-tiny, italian-nano |
| Nepali | None | nepali, nepali-nano |
| Polish | None | polish |
| Portuguese (Brazil) | None | portuguese, portuguese-tiny |
| Romanian | None | romanian, romanian-tiny |
| Russian | None | russian, russian-tiny, russian-nano |
| Spanish (Spain) | None | spanish, spanish-tiny, spanish-nano |
| Turkish | None | turkish, turkish-tiny |
| Vietnamese | None | vietnamese, vietnamese-nano |

The previous ten English registrations include [Amy, MCU and Trellis](../ADDING_MODELS.md),
[six Kokopop conversions](../SANO_KOKOPOP_SIZES.md) and the
[older 294k Heart Nano](../SANO_HEART_NANO.md). HFC classic, Kristin classic and
Heart 2.27M had Kokopop results only. Those timings belong to that separate
runtime. The new 104k Heart Nano has different weights and architecture. The
[38 new registrations](../MODEL_SUPPORT.md#ampixa-browser-demo-december-2026)
use the prefix `sano-web-`. Each profile binds one voice to one article edition.

## Execution

The browser workers use the publisher's JavaScript and WASM on CPU. No WebGPU
provider is available on these paths. The 12 Piper nano voices and HFC 26k
stream PCM per sentence at 24 kHz. Piper 1.8 eSpeak uses the voice metadata
and strips parenthesized language markers from IPA. Audit unexpected symbols
before measuring. Heart Nano uses the 62-symbol Misaki frontend and its own
24 kHz DSP decoder. The pinned browser seed is recorded as a decimal string.

Classic voices use 22,050 Hz WASM with the metadata length scale. For half
precision bundles the worker verifies the publisher's widened FP32 digests.
The speech parameter totals sum the metadata's front and decoder float counts.
This accounts for differences from rounded picker labels, especially Vietnamese
and Indonesian. The worker prefers whitespace or punctuation within 120 UTF-16
units. Chinese, Vietnamese, Hindi and Indonesian use 64 because 120 exceeded
several checkpoints’ token limits during diagnostics. Pieces exceeding a model
limit are split again at whitespace and phonemized afresh. All pieces remain within each original source span.
The pinyin lexicon, Russian stress dictionary and Arabic diacritizer run locally.
The Russian archive packs the complete dictionary for offline use, increasing
initial download size relative to lazy shard fetching.

## Reproduce

Review [terms](../LICENSING.md#ampixa-sanotts-browser-profiles) before use.
For either Russian profile, first download the pinned repository and run the
following from the benchmark checkout with UPSTREAM set to that source root.

```sh
revision=f6530fa957464dcf6960479fa1ab383f5c041f5d
node tools/build-sano-classic-ru-archive.mjs "$UPSTREAM/web/g2p-lazy/ru" \
  ".cache/public/models/sano-classic/$revision/web/g2p-lazy/ru/archive.json"
```

From a clean checkout, select the browser key, fetch and verify it, and audit
the full edition before the smoke and scored run. For a classic voice use
`node tools/check-sano-classic-frontend.mjs "$model"` for the audit.

```sh
model=sano-web-nepali-nano
fixture=ne-article-v1
npm run assets -- fetch --model "$model" --accept-license
npm run assets -- verify --model "$model" --accept-license
node tools/check-sano-web-nano-frontend.mjs "$model"
npm run bench -- run --model "$model" --fixture "$fixture" --backend cpu --smoke --accept-license
npm run bench -- run --model "$model" --fixture "$fixture" --backend cpu --accept-license \
  --scenario warm --warm-protocol v3 --repetitions 1 --machine "$machine"
```

Use the actual machine label. One full article warms the engine while the
harness samples Chrome process-tree RSS. The single scored observation has
sampling disabled. Compare only matching editions and protocols. Finite PCM
and complete span counts cannot certify pronunciation or transcript accuracy.
The Nepali translation is AI-assisted and has no independent human review.

## Full article results

[Compare the 38 profiles](https://ngelik.github.io/tts-bench/?view=table&q=sano-web) or select a language below.
Each voice links to its run report. Play opens the first 30 seconds of the scored recording.
Full recordings remain local.

These are single warm CPU observations in Chrome 159 on an 8-core M1 Pro with
16 GiB RAM, using [the published adapters](https://github.com/ngelik/tts-bench/tree/14499b047321d43ff072bb257ba81934bdf63f25).
The runs were sequential, starting with the smallest group, then Tiny and Classic.
Other applications were open. Article lengths and speaking rates vary across
languages. Compare times within an article edition. RTF is generation time divided
by audio duration. A value below 1 means generation was faster than playback.
First PCM measures the delay to the first output samples.

All 3,676 scored source segments produced nonempty, finite audio. A scan of
the full PCM16 recordings found occasional full-scale samples in Spanish Nano
(868 of 30,468,864 samples, including 44 in the clip) and Italian Nano
(19 of 29,059,840, all after the clip). The longest such sequence was four
samples. These peaks may indicate brief clipping. Clips preserve the original
samples without gain adjustment. The timing results do not rate speech quality.

| Article | Voice | Generation (s) | Audio (s) | RTF | First PCM (ms) | Clip |
|---|---|---:|---:|---:|---:|---|
| [ar](https://ngelik.github.io/tts-bench/?lang=ar&view=table&q=sano-web) | [arabic](../../results/2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226/summary.md) | 686.46 | 1941.91 | 0.3535 | 2700.9 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-09-58-166z-sano-web-arabic-cpu-warm-507b8226--sano-web-arabic--cpu.wav) |
| [cs](https://ngelik.github.io/tts-bench/?lang=cs&view=table&q=sano-web) | [czech-tiny](../../results/2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620/summary.md) | 216.74 | 1518.70 | 0.1427 | 1144.8 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-30-10-497z-sano-web-czech-tiny-cpu-warm-03fc9620--sano-web-czech-tiny--cpu.wav) |
| [cs](https://ngelik.github.io/tts-bench/?lang=cs&view=table&q=sano-web) | [czech](../../results/2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6/summary.md) | 527.15 | 1527.03 | 0.3452 | 3016.3 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-06-44-582z-sano-web-czech-cpu-warm-69c183e6--sano-web-czech--cpu.wav) |
| [de](https://ngelik.github.io/tts-bench/?lang=de&view=table&q=sano-web) | [german-nano](../../results/2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb/summary.md) | 38.37 | 1347.57 | 0.0285 | 18.8 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-50-47-944z-sano-web-german-nano-cpu-warm-221163cb--sano-web-german-nano--cpu.wav) |
| [de](https://ngelik.github.io/tts-bench/?lang=de&view=table&q=sano-web) | [german-tiny](../../results/2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce/summary.md) | 145.87 | 1046.87 | 0.1393 | 623.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-37-20-270z-sano-web-german-tiny-cpu-warm-df3e64ce--sano-web-german-tiny--cpu.wav) |
| [de](https://ngelik.github.io/tts-bench/?lang=de&view=table&q=sano-web) | [german](../../results/2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72/summary.md) | 371.59 | 1039.24 | 0.3576 | 1620.2 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-35-59-056z-sano-web-german-cpu-warm-ccbaca72--sano-web-german--cpu.wav) |
| [en](https://ngelik.github.io/tts-bench/?lang=en&view=table&q=sano-web) | [amy-nano](../../results/2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452/summary.md) | 28.90 | 1304.43 | 0.0222 | 12.6 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-56-03-720z-sano-web-amy-nano-cpu-warm-95783452--sano-web-amy-nano--cpu.wav) |
| [en](https://ngelik.github.io/tts-bench/?lang=en&view=table&q=sano-web) | [en-hfc-26k](../../results/2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c/summary.md) | 10.15 | 1158.46 | 0.0088 | 8.8 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-00-11-280z-sano-web-en-hfc-26k-cpu-warm-fb93ca6c--sano-web-en-hfc-26k--cpu.wav) |
| [en](https://ngelik.github.io/tts-bench/?lang=en&view=table&q=sano-web) | [heartnano-dsp](../../results/2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716/summary.md) | 26.61 | 1339.88 | 0.0199 | 83.3 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-57-09-691z-sano-web-heartnano-dsp-cpu-warm-f4955716--sano-web-heartnano-dsp--cpu.wav) |
| [en](https://ngelik.github.io/tts-bench/?lang=en&view=table&q=sano-web) | [hfc-nano](../../results/2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f/summary.md) | 27.17 | 1168.03 | 0.0233 | 13.3 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-52-12-324z-sano-web-hfc-nano-cpu-warm-5bdaf41f--sano-web-hfc-nano--cpu.wav) |
| [en](https://ngelik.github.io/tts-bench/?lang=en&view=table&q=sano-web) | [kristin-nano](../../results/2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e/summary.md) | 26.20 | 1172.92 | 0.0223 | 12.3 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-59-11-884z-sano-web-kristin-nano-cpu-warm-001dc08e--sano-web-kristin-nano--cpu.wav) |
| [es-ES](https://ngelik.github.io/tts-bench/?lang=es-ES&view=table&q=sano-web) | [spanish-nano](../../results/2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174/summary.md) | 28.70 | 1269.54 | 0.0226 | 13.0 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-00-38-236z-sano-web-spanish-nano-cpu-warm-e06ae174--sano-web-spanish-nano--cpu.wav) |
| [es-ES](https://ngelik.github.io/tts-bench/?lang=es-ES&view=table&q=sano-web) | [spanish-tiny](../../results/2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe/summary.md) | 137.68 | 1118.31 | 0.1231 | 670.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-20-11-547z-sano-web-spanish-tiny-cpu-warm-41de72fe--sano-web-spanish-tiny--cpu.wav) |
| [es-ES](https://ngelik.github.io/tts-bench/?lang=es-ES&view=table&q=sano-web) | [spanish](../../results/2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568/summary.md) | 434.31 | 1128.48 | 0.3849 | 1930.1 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-21-48-331z-sano-web-spanish-cpu-warm-ba1d9568--sano-web-spanish--cpu.wav) |
| [fr](https://ngelik.github.io/tts-bench/?lang=fr&view=table&q=sano-web) | [french-nano](../../results/2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff/summary.md) | 35.15 | 1241.13 | 0.0283 | 18.5 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-49-30-580z-sano-web-french-nano-cpu-warm-5018bfff--sano-web-french-nano--cpu.wav) |
| [fr](https://ngelik.github.io/tts-bench/?lang=fr&view=table&q=sano-web) | [french](../../results/2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa/summary.md) | 373.43 | 1050.94 | 0.3553 | 1713.2 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-25-01-026z-sano-web-french-cpu-warm-7b5098aa--sano-web-french--cpu.wav) |
| [hi](https://ngelik.github.io/tts-bench/?lang=hi&view=table&q=sano-web) | [hindi-nano](../../results/2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1/summary.md) | 36.74 | 1357.53 | 0.0271 | 20.0 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-02-50-981z-sano-web-hindi-nano-cpu-warm-c1d527e1--sano-web-hindi-nano--cpu.wav) |
| [hi](https://ngelik.github.io/tts-bench/?lang=hi&view=table&q=sano-web) | [hindi](../../results/2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797/summary.md) | 332.40 | 1140.08 | 0.2916 | 1048.3 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t02-07-47-309z-sano-web-hindi-cpu-warm-75595797--sano-web-hindi--cpu.wav) |
| [id](https://ngelik.github.io/tts-bench/?lang=id&view=table&q=sano-web) | [indonesian-nano](../../results/2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408/summary.md) | 41.87 | 1488.17 | 0.0281 | 20.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-53-15-001z-sano-web-indonesian-nano-cpu-warm-9a4c0408--sano-web-indonesian-nano--cpu.wav) |
| [id](https://ngelik.github.io/tts-bench/?lang=id&view=table&q=sano-web) | [indonesian](../../results/2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017/summary.md) | 546.99 | 1529.06 | 0.3577 | 1449.8 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-48-22-761z-sano-web-indonesian-cpu-warm-fe6e9017--sano-web-indonesian--cpu.wav) |
| [it](https://ngelik.github.io/tts-bench/?lang=it&view=table&q=sano-web) | [italian-nano](../../results/2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8/summary.md) | 27.45 | 1210.83 | 0.0227 | 12.0 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-58-10-060z-sano-web-italian-nano-cpu-warm-4310a3a8--sano-web-italian-nano--cpu.wav) |
| [it](https://ngelik.github.io/tts-bench/?lang=it&view=table&q=sano-web) | [italian-tiny](../../results/2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4/summary.md) | 175.37 | 1096.79 | 0.1599 | 806.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-42-34-224z-sano-web-italian-tiny-cpu-warm-eba097d4--sano-web-italian-tiny--cpu.wav) |
| [it](https://ngelik.github.io/tts-bench/?lang=it&view=table&q=sano-web) | [italian](../../results/2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef/summary.md) | 381.13 | 1110.84 | 0.3431 | 1680.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t02-33-33-637z-sano-web-italian-cpu-warm-2263c4ef--sano-web-italian--cpu.wav) |
| [ne](https://ngelik.github.io/tts-bench/?lang=ne&view=table&q=sano-web) | [nepali-nano](../../results/2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351/summary.md) | 30.88 | 1092.82 | 0.0283 | 23.0 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-01-42-570z-sano-web-nepali-nano-cpu-warm-e4752351--sano-web-nepali-nano--cpu.wav) |
| [ne](https://ngelik.github.io/tts-bench/?lang=ne&view=table&q=sano-web) | [nepali](../../results/2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d/summary.md) | 278.91 | 945.09 | 0.2951 | 1701.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-44-19-279z-sano-web-nepali-cpu-warm-3bf34a8d--sano-web-nepali--cpu.wav) |
| [pl](https://ngelik.github.io/tts-bench/?lang=pl&view=table&q=sano-web) | [polish](../../results/2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814/summary.md) | 487.21 | 1340.77 | 0.3634 | 2574.0 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t23-04-58-554z-sano-web-polish-cpu-warm-f5e63814--sano-web-polish--cpu.wav) |
| [pt-BR](https://ngelik.github.io/tts-bench/?lang=pt-BR&view=table&q=sano-web) | [portuguese-tiny](../../results/2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c/summary.md) | 153.88 | 1238.66 | 0.1242 | 743.0 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-09-29-127z-sano-web-portuguese-tiny-cpu-warm-cd27e84c--sano-web-portuguese-tiny--cpu.wav) |
| [pt-BR](https://ngelik.github.io/tts-bench/?lang=pt-BR&view=table&q=sano-web) | [portuguese](../../results/2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66/summary.md) | 462.66 | 1267.21 | 0.3651 | 2192.6 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-54-24-078z-sano-web-portuguese-cpu-warm-ef88ed66--sano-web-portuguese--cpu.wav) |
| [ro](https://ngelik.github.io/tts-bench/?lang=ro&view=table&q=sano-web) | [romanian-tiny](../../results/2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24/summary.md) | 155.09 | 1245.53 | 0.1245 | 783.1 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-14-51-926z-sano-web-romanian-tiny-cpu-warm-8ca5de24--sano-web-romanian-tiny--cpu.wav) |
| [ro](https://ngelik.github.io/tts-bench/?lang=ro&view=table&q=sano-web) | [romanian](../../results/2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79/summary.md) | 490.13 | 1286.03 | 0.3811 | 2613.0 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-48-19-975z-sano-web-romanian-cpu-warm-ece94f79--sano-web-romanian--cpu.wav) |
| [ru](https://ngelik.github.io/tts-bench/?lang=ru&view=table&q=sano-web) | [russian-nano](../../results/2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44/summary.md) | 34.14 | 1474.90 | 0.0231 | 14.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-54-46-876z-sano-web-russian-nano-cpu-warm-54bc1b44--sano-web-russian-nano--cpu.wav) |
| [ru](https://ngelik.github.io/tts-bench/?lang=ru&view=table&q=sano-web) | [russian-tiny](../../results/2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac/summary.md) | 154.01 | 1223.19 | 0.1259 | 779.3 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-04-11-927z-sano-web-russian-tiny-cpu-warm-5da120ac--sano-web-russian-tiny--cpu.wav) |
| [ru](https://ngelik.github.io/tts-bench/?lang=ru&view=table&q=sano-web) | [russian](../../results/2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2/summary.md) | 427.94 | 1237.87 | 0.3457 | 2227.6 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t02-19-02-736z-sano-web-russian-cpu-warm-9543c2a2--sano-web-russian--cpu.wav) |
| [tr](https://ngelik.github.io/tts-bench/?lang=tr&view=table&q=sano-web) | [turkish-tiny](../../results/2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408/summary.md) | 156.87 | 1187.81 | 0.1321 | 821.6 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t22-24-55-975z-sano-web-turkish-tiny-cpu-warm-40444408--sano-web-turkish-tiny--cpu.wav) |
| [tr](https://ngelik.github.io/tts-bench/?lang=tr&view=table&q=sano-web) | [turkish](../../results/2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8/summary.md) | 412.32 | 1195.21 | 0.3450 | 2269.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-53-48-309z-sano-web-turkish-cpu-warm-cbb633b8--sano-web-turkish--cpu.wav) |
| [vi](https://ngelik.github.io/tts-bench/?lang=vi&view=table&q=sano-web) | [vietnamese-nano](../../results/2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02/summary.md) | 28.62 | 935.18 | 0.0306 | 27.7 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-15t21-48-25-354z-sano-web-vietnamese-nano-cpu-warm-2a758b02--sano-web-vietnamese-nano--cpu.wav) |
| [vi](https://ngelik.github.io/tts-bench/?lang=vi&view=table&q=sano-web) | [vietnamese](../../results/2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238/summary.md) | 314.10 | 917.79 | 0.3422 | 875.1 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t01-33-41-690z-sano-web-vietnamese-cpu-warm-0b8b7238--sano-web-vietnamese--cpu.wav) |
| [zh-Hans](https://ngelik.github.io/tts-bench/?lang=zh-Hans&view=table&q=sano-web) | [chinese-xiaoya](../../results/2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25/summary.md) | 497.72 | 1389.69 | 0.3581 | 4665.5 | [Play](https://ngelik.github.io/tts-bench/audio/?sample=2026-12-16t00-37-25-640z-sano-web-chinese-xiaoya-cpu-warm-e0645d25--sano-web-chinese-xiaoya--cpu.wav) |

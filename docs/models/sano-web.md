# Ampixa sanoTTS browser coverage

The [live demo](https://ampixa.github.io/sanoTTS/) matched the [pinned HTML](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/index.html#L675-L795)
on December 15, 2026. Its picker lists 44 options in 17 languages, including Polish
and the English 26k HFC voice. The [project README](https://github.com/Ampixa/sanoTTS/tree/f6530fa957464dcf6960479fa1ab383f5c041f5d)
describes several other distributions. The Python-only 888k Heart announcement
does not change the browser's [2,272,145-parameter Heart](https://github.com/Ampixa/sanoTTS/blob/f6530fa957464dcf6960479fa1ab383f5c041f5d/web/voices/heart/meta.json).
Old directories and sample files do not count as additional picker entries.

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

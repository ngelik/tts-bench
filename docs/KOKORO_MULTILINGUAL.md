# Kokoro 82M multilingual browser profiles

Kokoro uses the pinned v1.0 FP32 ONNX graph in both CPU WASM and hardware WebGPU. Each language profile uses the registered article and the fixed preset below. The English profile retains af_heart.

| Article edition | Preset | Frontend |
| --- | --- | --- |
| es-ES | ef_dora | eSpeak NG, Spanish |
| fr | ff_siwis | eSpeak NG, French |
| hi | hf_alpha | eSpeak NG, Hindi |
| it | if_sara | eSpeak NG, Italian |
| ja | jf_alpha | Source-aligned Open JTalk readings and the Cutlet-derived IPA table |
| pt-BR | pf_dora | eSpeak NG, Brazilian Portuguese |
| zh-Hans | zf_xiaobei | Misaki 0.9.4 ZHG2P, Kokoro v1.0 profile |

The Japanese browser profile uses the pinned Open JTalk provider shared with the benchmark's Japanese frontend implementation. Its readings and IPA table make up the benchmark frontend for this edition. The Mandarin profile uses the pure-Python Misaki closure locked in web/kokoro/mandarin-v1-closure.json. It returns phonemes without word alignment. Both profiles keep the registered article and source span boundaries.

The `japanese-sentences-v1` and `mandarin-sentences-v1` profiles send sentence requests within each canonical source span and retain the original span boundaries for reporting. The Japanese frontend joins Open JTalk numeric expansion readings to their following source digits and reads the en dash between years as `から`. Its trace preserves source whitespace. The Mandarin frontend encodes middle dots in transliterated names as phoneme boundaries. The Italian profile encodes eSpeak's dental `d` as the tokenizer's base `d` token. Each route rejects unknown phonemes and requests above 512 tokens.

The registered Japanese fixture splits `31,400` between two spans. The reading presents the complete amount across that boundary while retaining the original character ranges in the source trace.

## Local assets

The existing English setup uses the default fixture. To stage one of the other locales, add the exact article fixture to the standard asset command. For French, run:

    npm run assets -- fetch --model kokoro-82m --fixture fr-article-v1 --accept-license
    npm run assets -- verify --model kokoro-82m --fixture fr-article-v1 --accept-license

The Japanese profile uses the exact two generated wheels in the Tiny Voca JA v3 cache. Follow the pinned build and wheel staging instructions there, then fetch and verify kokoro-82m for ja-article-v1. [Tiny Voca JA v3](TINY_VOCA_JA_V3.md)

Place the nine pinned inputs from the Mandarin closure manifest in one directory. The Jieba distribution omits its license file, so the manifest pins the notice from the matching source release. [Jieba v0.42.1 notice](https://github.com/fxsjy/jieba/blob/1e20c89b66f56c9301b0feed211733ffaa1bd72a/LICENSE). Build the deterministic frontend bundle, then stage it at the existing checkout's local asset cache path:

    python3 tools/build-kokoro-mandarin-closure.py \
      --closure web/kokoro/mandarin-v1-closure.json \
      --artifacts /path/to/pinned-archives \
      --out .cache/public/models/kokoro-82m/mandarin-v1/frontend.zip \
      --manifest /path/to/mandarin-bundle-manifest.json
    npm run assets -- fetch --model kokoro-82m --fixture zh-hans-article-v1 --accept-license
    npm run assets -- verify --model kokoro-82m --fixture zh-hans-article-v1 --accept-license

The builder verifies each declared archive hash and byte count and packs the required frontend modules and notices. The lock and worker verify the final ZIP. The runtime reads only local assets in Chrome. The model uses Apache-2.0 terms. The frontend dependencies retain their individual notices. [Kokoro model voice catalog](https://huggingface.co/hexgrad/Kokoro-82M/blob/f3ff3571791e39611d31c381e3a41a3af07b4987/VOICES.md)

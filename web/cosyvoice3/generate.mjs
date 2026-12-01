// Required Notice: Copyright 2026 Danyal Malik (https://github.com/mdanyalmalik/quick-inf)
// PolyForm Noncommercial 1.0.0. Adapted for this benchmark; see NOTICE.md and LICENSE-upstream.
import { normalizeEnglish, splitParagraph } from './text.mjs';
import { getOpenJTalkReadingNodes } from '../kokoro/openjtalk-reading-nodes.mjs';
export function prepareText(text, tokenizer) {
    const normalized = normalizeEnglish(text);
    const chunks = splitParagraph(normalized, (s)=>tokenizer.encode(s).length);
    if (!chunks.length) throw new Error('CosyVoice3 normalized the source span to empty text.');
    return chunks;
}
export const CROSS_LINGUAL_CONTROL_PREFIX = Object.freeze([2610, 525, 264, 10950, 17847, 13, 151646]);
const JAPANESE_PUNCTUATION = /^[\p{P}\p{S}\s]+$/u;
const KATAKANA_READING = /^[\u30a0-\u30ff\u31f0-\u31ff\u3005\u309d\u309e\u30fc\s]+$/u;
const KATAKANA_LETTER = /[\u30a1-\u30fa\u30fd-\u30ff\u31f0-\u31ff\u3005\u309d\u309e]/u;
function toKatakana(reading) {
    return Array.from(reading, ch => {
        const cp = ch.codePointAt(0);
        return cp >= 0x3041 && cp <= 0x3096 ? String.fromCodePoint(cp + 0x60) : ch;
    }).join('');
}
function japaneseReading(node, sourceSpanId) {
    const raw = typeof node.pron === 'string' && node.pron.trim()
        ? node.pron
        : typeof node.read === 'string' ? node.read : '';
    if (!raw.trim()) {
        const state = node.unknown ? 'unknown lexical node has no recoverable reading' : 'Open JTalk returned no reading';
        throw new Error(`Japanese source span ${sourceSpanId}: ${state} for ${JSON.stringify(node.source)}.`);
    }
    const katakanaWithMarkers = toKatakana(raw.trim());
    const devoicingMarkersRemoved = Array.from(katakanaWithMarkers).filter(ch => ch === "'" || ch === '’').length;
    const katakana = katakanaWithMarkers.replace(/[’']/gu, '');
    if (!KATAKANA_READING.test(katakana) || !katakana.trim()) {
        throw new Error(`Japanese source span ${sourceSpanId}: invalid non-Katakana reading for ${JSON.stringify(node.source)}: ${JSON.stringify(katakanaWithMarkers)}.`);
    }
    if (node.unknown && !KATAKANA_LETTER.test(katakana)) {
        throw new Error(`Japanese source span ${sourceSpanId}: unknown lexical node has no valid recovered Katakana reading for ${JSON.stringify(node.source)}.`);
    }
    return {katakana, devoicingMarkersRemoved};
}

export async function prepareJapaneseTextDetails(text, tokenizer, sourceSpanId) {
    const nodes = await getOpenJTalkReadingNodes(text, sourceSpanId);
    const represented = [];
    let devoicingMarkersRemoved = 0;
    for (const node of nodes) {
        const punctuation = JAPANESE_PUNCTUATION.test(node.source);
        if (node.ignored || punctuation && node.reading === '、' && !node.unknown) {
            if (!punctuation) throw new Error(`Japanese source span ${sourceSpanId}: ignored Open JTalk node contains unrepresented source ${JSON.stringify(node.source)}.`);
            represented.push(node.source);
            continue;
        }
        const recovered = japaneseReading(node, sourceSpanId);
        devoicingMarkersRemoved += recovered.devoicingMarkersRemoved;
        represented.push(recovered.katakana);
    }
    if (!represented.length || represented.join('').trim() === '') throw new Error(`Japanese source span ${sourceSpanId}: reading frontend returned empty text.`);
    const chunks = [];
    let current = '';
    let currentIds = [];
    for (const part of represented) {
        const ids = tokenizer.encode(current + part);
        if (ids.length > 80 && current) {
            chunks.push(current);
            current = part;
            currentIds = tokenizer.encode(current);
            if (currentIds.length > 80) throw new Error(`Japanese source span ${sourceSpanId}: one reading node exceeds the 80-token budget.`);
        } else {
            current += part;
            currentIds = ids;
            if (currentIds.length > 80) throw new Error(`Japanese source span ${sourceSpanId}: one reading node exceeds the 80-token budget.`);
        }
    }
    if (current) chunks.push(current);
    return {chunks, devoicingMarkersRemoved};
}

export async function prepareJapaneseText(text, tokenizer, sourceSpanId) {
    return (await prepareJapaneseTextDetails(text, tokenizer, sourceSpanId)).chunks;
}

export function packSourceScriptText(text, tokenizer, language, sourceSpanId) {
    if (typeof text !== 'string' || !text.length) throw new Error(`Source-script span ${sourceSpanId}: source text is empty.`);
    if (typeof Intl.Segmenter !== 'function') throw new Error(`Source-script span ${sourceSpanId}: Intl.Segmenter is unavailable for ${language}.`);
    const wordSegments = Array.from(new Intl.Segmenter(language, {granularity: 'word'}).segment(text), part => part.segment);
    if (wordSegments.join('') !== text) throw new Error(`Source-script span ${sourceSpanId}: ${language} word segmentation changed source text.`);
    const graphemes = value => Array.from(new Intl.Segmenter(language, {granularity: 'grapheme'}).segment(value), part => part.segment);
    const units = [];
    for (const segment of wordSegments) {
        if (tokenizer.encode(segment).length <= 80) {
            units.push(segment);
            continue;
        }
        let piece = '';
        for (const grapheme of graphemes(segment)) {
            if (tokenizer.encode(grapheme).length > 80) throw new Error(`Source-script span ${sourceSpanId}: one ${language} grapheme exceeds the 80-token budget.`);
            const candidate = piece + grapheme;
            if (piece && tokenizer.encode(candidate).length > 80) {
                units.push(piece);
                piece = grapheme;
            } else piece = candidate;
        }
        if (piece) units.push(piece);
    }
    const chunks = [];
    let current = '';
    for (const unit of units) {
        const candidate = current + unit;
        if (current && tokenizer.encode(candidate).length > 80) {
            chunks.push(current);
            current = unit;
        } else current = candidate;
        if (tokenizer.encode(current).length > 80) throw new Error(`Source-script span ${sourceSpanId}: one ${language} text unit exceeds the 80-token budget.`);
    }
    if (current) chunks.push(current);
    if (!chunks.length || chunks.join('') !== text) throw new Error(`Source-script span ${sourceSpanId}: bounded ${language} packs failed exact source preservation.`);
    return chunks;
}
export async function synthesize({ ort, sessions, tokenizer, voice, flowNoise }, text, emit, {
    language = 'en', sourceSpanId = 'unknown',
} = {}) {
    const chunks = language === 'ja'
        ? await prepareJapaneseText(text, tokenizer, sourceSpanId)
        : language === 'en'
          ? prepareText(text, tokenizer)
          : packSourceScriptText(text, tokenizer, language, sourceSpanId);
    const { embed, llm, flowEncoder, flowStep, hift } = sessions;
    const pastNames = kvNames(24, 'past_key_values');
    const presentNames = kvNames(24, 'present');
    const embedIds = async (ids)=>(await embed.run({
            ids: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [
                1,
                ids.length
            ])
        })).embeds;
    const promptFrames = voice.prompt_feat_shape[0];
    for (const [c, chunk] of chunks.entries()){
        const textIds = tokenizer.encode(chunk);
        const ids = language !== 'en' ? [
            COSY_TEXT_VOCAB + COSY_SOS,
            ...CROSS_LINGUAL_CONTROL_PREFIX,
            ...textIds,
            COSY_TEXT_VOCAB + COSY_TASK
        ] : [
            COSY_TEXT_VOCAB + COSY_SOS,
            ...voice.prompt_text_ids,
            ...textIds,
            COSY_TEXT_VOCAB + COSY_TASK,
            ...voice.prompt_speech_tokens.map((s)=>COSY_TEXT_VOCAB + s)
        ];
        let embeds = await embedIds(ids);
        let past = Object.fromEntries(pastNames.map((n)=>[
                n,
                new ort.Tensor('float32', new Float32Array(0), [
                    1,
                    2,
                    0,
                    64
                ])
            ]));
        const decoded = [];
        const kept = [];
        let silent = 0;
        let stopped = false;
        let total = 0;
        try {
            for(let i = 0; i < textIds.length * 20; i++){
                total += embeds.dims[1];
                const out = await llm.run({
                    inputs_embeds: embeds,
                    attention_mask: new ort.Tensor('int64', new BigInt64Array(total).fill(1n), [
                        1,
                        total
                    ]),
                    ...past
                });
                embeds.dispose();
                embeds = null;
                for (const t of Object.values(past))t.dispose();
                past = Object.fromEntries(presentNames.map((n, k)=>[
                        pastNames[k],
                        out[n]
                    ]));
                const logits = out.logits.data;
                const logp = logSoftmax(logits.subarray(logits.length - COSY_LOGITS));
                out.logits.dispose();
                if (i < textIds.length * 2) logp[COSY_SOS] = -Infinity;
                const token = rasSample(logp, decoded);
                if (token >= COSY_SOS) {
                    stopped = true;
                    break;
                }
                decoded.push(token);
                silent = COSY_SILENT.has(token) ? silent + 1 : 0;
                if (silent <= 5) kept.push(token);
                embeds = await embedIds([
                    COSY_TEXT_VOCAB + token
                ]);
            }
        } finally{
            embeds?.dispose();
            for (const t of Object.values(past))t.dispose();
        }
        if (!stopped || kept.length === 0) throw new Error('CosyVoice3 did not complete the speech-token sequence.');
        const tokens = [
            ...voice.prompt_speech_tokens,
            ...kept
        ];
        const enc = await flowEncoder.run({
            tokens: new ort.Tensor('int64', BigInt64Array.from(tokens, BigInt), [
                1,
                tokens.length
            ]),
            embedding: new ort.Tensor('float32', Float32Array.from(voice.embedding), [
                1,
                voice.embedding.length
            ]),
            prompt_feat: new ort.Tensor('float32', Float32Array.from(voice.prompt_feat), [
                1,
                promptFrames,
                80
            ])
        });
        const frames = enc.mu.dims[2];
        const start = new Float32Array(80 * frames);
        const random = frames > COSY_NOISE_FRAMES ? gaussian(start.length, Math.random() * 2 ** 31 | 0) : null;
        for(let ch = 0; ch < 80; ch++)for(let f = 0; f < frames; f++)start[ch * frames + f] = random ? random[ch * frames + f] : flowNoise[ch * COSY_NOISE_FRAMES + f];
        let x = new ort.Tensor('float32', start, [
            1,
            80,
            frames
        ]);
        const span = Array.from({
            length: COSY_FLOW_STEPS + 1
        }, (_, i)=>Math.fround(1 - Math.cos(Math.fround(Math.fround(i / COSY_FLOW_STEPS) * Math.fround(0.5 * Math.PI)))));
        let t = span[0];
        let dt = Math.fround(span[1] - t);
        for(let step = 1; step <= COSY_FLOW_STEPS; step++){
            const next = (await flowStep.run({
                x,
                mu: enc.mu,
                spks: enc.spks,
                cond: enc.cond,
                t: new ort.Tensor('float32', new Float32Array([
                    t
                ]), [
                    1
                ]),
                dt: new ort.Tensor('float32', new Float32Array([
                    dt
                ]), [
                    1
                ])
            })).x_next;
            x.dispose();
            x = next;
            t = Math.fround(t + dt);
            if (step < COSY_FLOW_STEPS) dt = Math.fround(span[step + 1] - t);
        }
        for (const v of Object.values(enc))v.dispose();
        const full = await x.getData();
        x.dispose();
        const melFrames = frames - promptFrames;
        const mel = new Float32Array(80 * melFrames);
        for(let ch = 0; ch < 80; ch++)mel.set(full.subarray(ch * frames + promptFrames, (ch + 1) * frames), ch * melFrames);
        const noise = Float32Array.from({
            length: 480 * melFrames * 9
        }, Math.random);
        const audio = (await hift.run({
            mel: new ort.Tensor('float32', mel, [
                1,
                80,
                melFrames
            ]),
            noise: new ort.Tensor('float32', noise, [
                1,
                480 * melFrames,
                9
            ])
        })).audio;
        emit(new Float32Array(audio.data), c + 1, chunks.length);
        audio.dispose();
    }
}
const COSY_TEXT_VOCAB = 151936;
const COSY_SOS = 6561;
const COSY_TASK = 6563;
const COSY_LOGITS = 6761;
const COSY_SILENT = new Set([
    1,
    2,
    28,
    29,
    55,
    248,
    494,
    2241,
    2242,
    2322,
    2323
]);
const COSY_FLOW_STEPS = 10;
const COSY_NOISE_FRAMES = 3000;
function logSoftmax(logits) {
    let max = -Infinity;
    for (const v of logits)max = Math.max(max, v);
    let sum = 0;
    for (const v of logits)sum += Math.exp(v - max);
    const log = Math.log(sum);
    return Float64Array.from(logits, (v)=>v - max - log);
}
function drawFrom(logp, indices) {
    const max = Math.max(...indices.map((i)=>logp[i]));
    const weights = indices.map((i)=>Math.exp(logp[i] - max));
    let u = Math.random() * weights.reduce((a, b)=>a + b, 0);
    for(let k = 0; k < indices.length; k++)if ((u -= weights[k]) < 0) return indices[k];
    return indices[indices.length - 1];
}
function rasSample(logp, decoded) {
    const order = Array.from(logp.keys()).sort((a, b)=>logp[b] - logp[a] || a - b);
    const max = logp[order[0]];
    let total = 0;
    for (const v of logp)total += Math.exp(v - max);
    const picked = [];
    let cum = 0;
    for (const i of order){
        if (cum >= 0.8 || picked.length >= 25) break;
        cum += Math.exp(logp[i] - max) / total;
        picked.push(i);
    }
    const top = drawFrom(logp, picked);
    if (decoded.slice(-10).filter((t)=>t === top).length >= 1) {
        logp[top] = -Infinity;
        return drawFrom(logp, Array.from(logp.keys()).filter((i)=>logp[i] > -Infinity));
    }
    return top;
}
export function gaussian(n, seed) {
    let s = seed >>> 0 || 1;
    const uniform = ()=>{
        s ^= s << 13;
        s ^= s >>> 17;
        s ^= s << 5;
        return ((s >>> 0) + 1) / 4294967297;
    };
    const out = new Float32Array(n);
    for(let i = 0; i < n; i += 2){
        const r = Math.sqrt(-2 * Math.log(uniform()));
        const theta = 2 * Math.PI * uniform();
        out[i] = r * Math.cos(theta);
        if (i + 1 < n) out[i + 1] = r * Math.sin(theta);
    }
    return out;
}
function kvNames(layers, prefix) {
    return Array.from({
        length: layers
    }, (_, i)=>[
            `${prefix}.${i}.key`,
            `${prefix}.${i}.value`
        ]).flat();
}
export function fromHalf(values) {
    if (!(values instanceof Uint16Array)) return Float32Array.from(values);
    const out = new Float32Array(values.length);
    for(let i = 0; i < values.length; i++){
        const h = values[i];
        const sign = h & 0x8000 ? -1 : 1;
        const exp = h >>> 10 & 0x1f;
        const mant = h & 0x3ff;
        out[i] = exp === 0 ? sign * mant * 2 ** -24 : exp === 0x1f ? mant ? NaN : sign * Infinity : sign * (1 + mant / 1024) * 2 ** (exp - 15);
    }
    return out;
}

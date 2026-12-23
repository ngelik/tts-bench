import { normalizeMms } from '../mms/normalize.mjs';

// The original full English fixture omits language in its legacy receipt.
export function resolveEnglish(fixtureId, language) {
  if (fixtureId !== 'english-20k-v1' || (language !== undefined && language !== 'en')) {
    throw new Error('NeuTTS requires the registered English article');
  }
  return 'en';
}

// These two pinned, uncompressed ZIP members are little-endian IntStorage.
// Read only its raw conditioning codes. Never execute the pickle.
export function referenceCodes(buffer, voice) {
  const [nameOffset, offset, count] = voice === 'emily' ? [628, 704, 402] : [372, 448, 372];
  const member = voice + '/data/0';
  const data = new DataView(buffer);
  const end = offset + count * 4;
  if (new TextDecoder().decode(new Uint8Array(buffer, nameOffset, member.length)) !== member ||
      data.getUint32(end, true) !== 0x08074b50 || data.getUint32(end + 8, true) !== count * 4) {
    throw new Error('Unexpected reference layout');
  }
  const codes = Array.from({ length: count }, (_, i) => data.getInt32(offset + i * 4, true));
  if (codes.some(code => code < 0 || code > 65535)) throw new Error('Invalid reference code');
  return codes;
}

export function normalize2e(text) {
  if (!text.trim() || text.includes('<|')) throw new Error('Invalid 2E input');
  return text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').normalize('NFKC');
}

export async function phones(text, phonemize) {
  const normalized = normalizeMms(text);
  if (!normalized || /\d|<\|/.test(normalized)) throw new Error('Invalid NeuTTS source');
  const pieces = normalized.split(/([;:,.!?"()[\]]+)/u);
  const output = [];
  for (const [i, piece] of pieces.entries()) {
    if (i % 2 || !piece.trim()) { output.push(piece); continue; }
    const ipa = (await phonemize(piece.trim(), 'en-us')).join(' ').trim();
    if (!ipa || /\d/.test(ipa)) throw new Error('Missing NeuTTS phonemes');
    output.push((piece.startsWith(' ') ? ' ' : '') + ipa + (piece.endsWith(' ') ? ' ' : ''));
  }
  return output.join('').replace(/\s+/gu, ' ').trim();
}

export function speechCodes(choice) {
  if (choice.finish_reason !== 'stop') throw new Error('NeuTTS generation did not stop normally');
  const text = choice.text;
  if (!/^(?:<\|speech_\d{1,5}\|>)+$/.test(text)) throw new Error('Expected only NeuTTS speech tokens, got ' + JSON.stringify(text.slice(0, 80)));
  const codes = Array.from(text.matchAll(/speech_(\d+)/g), match => Number(match[1]));
  if (codes.length < 2 || codes.some(x => x > 65535)) throw new Error('Invalid NeuCodec sequence');
  return Int32Array.from(codes);
}

// Spell non-Japanese notation explicitly before the two local readers see it.
export function japaneseText(text) {
  const result = text.replace(/31,$/, '三万一千').replaceAll('E.W.', 'イーダブリュー').replaceAll('dpi', 'ディーピーアイ')
    .replaceAll('A-', 'エーハイフン').replaceAll('×', 'かける').replaceAll('–', 'から')
    .replace(/(?<=\d),(?=\d{3})/g, '').replace(/\.(\d+)/g, (_, d) =>
      'てん' + [...d].map(n => 'ゼロ いち に さん よん ご ろく なな はち きゅう'.split(' ')[n]).join(''))
    .replace(/\d+/g, digits => {
      if (digits.length > 5) throw new Error('Unsupported Japanese numeral');
      return [...digits].map((n, i) => {
        const place = digits.length - i - 1;
        if (n === '0') return digits.length === 1 ? 'ゼロ' : '';
        return (n === '1' && place > 0 && place < 4 && !(place === 3 && i > 0) ? '' : '〇一二三四五六七八九'[n]) +
          ['', '十', '百', '千', '万'][place];
      }).join('');
    });
  if (/[^\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々「」、。・\s]/u.test(result)) {
    throw new Error('Unhandled Japanese notation in ' + result);
  }
  return result;
}

export function* readings(text, toKana, vocab) {
  for (const phrase of text.split(/[「」。、\s]+/u)) {
    const input = phrase.replace(/・/g, '');
    if (!input) continue;
    if ([...input].some(c => !vocab.has(c))) throw new Error('Unknown Koyori character in ' + input);
    // The bundled reader outputs an invalid long vowel after ン for this date range.
    const kana = input === '千九百六十二から千九百七十四' ? 'センキュウヒャクロクジュウニカラセンキュウヒャクナナジュウヨン' :
      /\p{Script=Han}/u.test(input) ? toKana(input) : input;
    if (!kana || !/^[ぁ-ゖァ-ヺー]+$/u.test(kana)) throw new Error('Invalid Koyori reading for ' + input);
    // Split at mora boundaries. At most two phonemes per ordinary mora plus pauses.
    const moras = kana.match(/.[ぁぃぅぇぉゃゅょゎァィゥェォャュョヮ]*ー*/gu);
    const width = Math.ceil(moras.length / Math.ceil(moras.length / 28));
    for (let i = 0; i < moras.length; i += width) yield moras.slice(i, i + width).join('');
  }
}

export function checkUtterances(input, phonemes) {
  const words = t => t.replace(/[^\p{L}\p{N}]/gu, '');
  if (!phonemes.length || phonemes.some(p => !p.text || p.text.includes('<unk>')) ||
      words(phonemes.map(p => p.sentence).join('')) !== words(input)) {
    throw new Error('Incomplete chibi-tts reading for ' + input);
  }
}

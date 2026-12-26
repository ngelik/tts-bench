import { japaneseText } from './japanese-text.mjs';

const enNumbers = {
  0:'zero',1:'one',2:'two',4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten',11:'eleven',
  17:'seventeen',18:'eighteen',19:'nineteen',22:'twenty two',30:'thirty',34:'thirty four',40:'forty',90:'ninety',
  600:'six hundred',612:'six hundred twelve',1956:'nineteen fifty six',1962:'nineteen sixty two',
  1970:'nineteen seventy',1971:'nineteen seventy one',1972:'nineteen seventy two',1974:'nineteen seventy four',
  1978:'nineteen seventy eight',1981:'nineteen eighty one',1983:'nineteen eighty three',1994:'nineteen ninety four',
  1998:'nineteen ninety eight',2007:'two thousand seven',2026:'twenty twenty six',2100:'twenty one hundred',
  '26,000':'twenty six thousand','31,400':'thirty one thousand four hundred',
};

function english(t) {
  return t.replaceAll('$1.8 million','one point eight million dollars')
    .replaceAll('$43.75','forty three dollars and seventy five cents').replaceAll('$2.40','two dollars and forty cents')
    .replace(/\$([0-9,]*\d)/g,'$1 dollars').replaceAll('1962-1974','1962 to 1974')
    .replaceAll('E.W.', 'E W.').replaceAll('p.m.', 'p m.').replaceAll('dpi','d p i')
    .replace(/(\d):(\d)/g,'$1 $2').replace(/(\d)\.(\d)/g,'$1 point $2')
    .replace(/\d+(?:,\d{3})?/g, n => {
      if (!enNumbers[n]) throw new Error('Unknown English number ' + n);
      return enNumbers[n];
    }).toLowerCase().replaceAll('-', ' ').replaceAll('"','').replace(/[;:]/g,',');
}

const extra = {
  okafor:'ow k ah f ao r 9 7 8 7 10 7', salma:'s aa l m ah 7 9 7 7 8', nia:'n iy ah 7 9 8',
};
const compounds = { dehumidifier:['de','humidifier'], boatbuilder:['boat','builder'], seawall:['sea','wall'], shipwrecks:['ship','wrecks'] };
const punctuation = new Map([['。','.'],['、',','],['，',','],['；',','],['：',','],['？','?'],['.','.'],[',',','],['?','?'],['!','!']]);

export function makeDictionary(raw, language) {
  const dict = new Map();
  let max = 0;
  for (const row of raw.trim().split('\n')) {
    const space = row.indexOf(' ');
    const key = row.slice(0, space);
    if (language === 'zh-Hans' && !/^[\p{Script=Han}]+$/u.test(key)) continue;
    dict.set(key, row.slice(space + 1));
    max = Math.max(key.length, max);
  }
  if (language === 'en') for (const [k,v] of Object.entries(extra)) dict.set(k,v);
  function entry(key) {
    const line = dict.get(key);
    if (!line) throw new Error('Missing MeloTTS pronunciation for ' + key);
    const items = line.trim().split(/\s+/);
    const n = items.length / 2;
    if (!Number.isInteger(n) || !n) throw new Error('Malformed pronunciation for ' + key);
    return items.slice(0,n).map((p,i) => [p,Number(items[i+n])]);
  }
  function word(key) {
    if (dict.has(key)) return entry(key);
    if (Object.hasOwn(compounds,key)) return compounds[key].flatMap(entry);
    if (key.endsWith("'s")) return [...entry(key.slice(0,-2)),['z',7]];
    return entry(key);
  }
  return input => {
    const chinese = language === 'zh-Hans';
    const text = chinese ? input.replace(/[·「」]/g,'') : english(input);
    const out = [];
    for (let i=0; i<text.length;) {
      const c = text[i];
      if (/\s/.test(c)) { i++; continue; }
      if (punctuation.has(c)) { out.push([punctuation.get(c),chinese?0:7]); i++; continue; }
      let key;
      if (chinese) {
        for (let n = Math.min(max,text.length-i); n>0; --n) {
          const candidate = text.slice(i,i+n);
          if (dict.has(candidate)) { key = candidate; break; }
        }
      } else key = text.slice(i).match(/^[a-z]+(?:'[a-z]+)?/)?.[0];
      if (!key) throw new Error('Unreadable MeloTTS text at ' + text.slice(i,i+16));
      out.push(...word(key));
      i += key.length;
    }
    return out;
  };
}

export function encode(phones, vocab, toneStart) {
  if (!phones.length) throw new Error('Empty MeloTTS span');
  const ids = [0], tones = [0];
  for (const [p,t] of [['_',toneStart],...phones,['_',toneStart]]) {
    const id = vocab.get(p);
    if (!Number.isInteger(id) || p === 'UNK' || !Number.isInteger(t) || t < 0 || t > 15) {
      throw new Error('Bad MeloTTS phone or tone ' + p + '/' + t);
    }
    ids.push(id,0);
    tones.push(t,0);
  }
  return {ids,tones};
}

export const profiles = {
  en: ['en_v2', 7, 0, 'English v2'],
  'zh-Hans': ['zh', 0, 1, 'Mandarin'],
  ja: ['ja', 6, 0, 'Japanese'],
  ko: ['ko', 11, 0, 'Korean'],
  'es-ES': ['es', 12, 0, 'Spanish'],
  fr: ['fr', 13, 0, 'French'],
};

function koreanNumber(s) {
  const units = ['', '십', '백', '천', '만'];
  if (s.length > units.length) throw Error('Unsupported Korean number');
  return Array.from(s, (d,i) => {
    const power = s.length-i-1;
    if (d === '0') return s.length === 1 ? '영' : '';
    return (d === '1' && power > 0 && power < 4 ? '' : '영일이삼사오육칠팔구'[d])+units[power];
  }).join('');
}

export function korean(text) {
  const input = text.replaceAll('E.W.', '이 더블유').replaceAll('dpi','디피아이')
    .replaceAll('A-', '에이 하이픈 ').replaceAll('×',' 곱하기 ').replaceAll('–','에서 ')
    .replace(/(?<=\d),(?=\d{3})/g,'').replaceAll('10월','시월').replaceAll('6월','유월')
    .replace(/(?<=\d)\.(\d+)/g,(_,n)=> '점'+[...n].map(koreanNumber).join(''))
    .replace(/\d+/g,koreanNumber).replace(/[“”"\s]/g,'').replace(/[;:]/g,',').normalize('NFD');
  // Map orthographic codas to the seven final consonants in the export.
  const finals = 'ᆨᆨᆨᆫᆫᆫᆮᆯᆨᆷᆯᆯᆯᆸᆯᆷᆸᆸᆮᆮᆼᆮᆮᆨᆮᆸᆮ';
  return Array.from(input,c=>[finals[c.charCodeAt(0)-0x11a8] ?? c,11]);
}

export function japanese(text, reader) {
  const phones = [];
  for (const part of japaneseText(text).split(/([。、])/)) {
    if (punctuation.has(part)) { phones.push([punctuation.get(part),6]); continue; }
    for (const phrase of part.split(/[「」\s]+/).filter(Boolean)) {
      const {symbols} = JSON.parse(reader.read_layer1(phrase));
      const speech = symbols.filter(p=>!['<bos>','<eos>','<sp>'].includes(p));
      if (!speech.length) throw Error('Missing Japanese reading');
      for (const p of speech) phones.push([p==='cl' ? 'q' : p==='_' ? ',' : p,6]);
    }
  }
  return phones;
}

export function ipa(text, tone) {
  const sounds = text.trim().replace(/\([a-z-]+\)/g,'').replace(/\n+/g,',').replace(/\s/g,'');
  if (!sounds) throw Error('Empty eSpeak reading');
  return Array.from(sounds,p=>[p,tone]).concat([['.',tone]]);
}

// The legacy full English fixture has no language field. Its smoke does.
export function resolveLanguage({language, fixtureId, expected}) {
  const locale = language ?? (fixtureId === 'english-20k-v1' ? 'en' : undefined);
  if (locale !== expected || !Object.hasOwn(profiles,locale)) throw Error('Unexpected MeloTTS language');
  return locale;
}

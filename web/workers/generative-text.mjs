import {japaneseText} from './japanese-text.mjs';

export const languages = ['en','zh-Hans','ja','ko','fr','es-ES','de','it','pt-BR','hi','nl','pl','tr','sv','da','nb','fi','el','ar','he','ru','sw'];

export function cangjie(rows) {
  const codes = new Map(), variants = new Map();
  for (const row of rows) {
    const [glyph,code] = row.split('\t');
    const alternatives = variants.get(code) ?? [];
    if (!alternatives.includes(glyph)) alternatives.push(glyph);
    variants.set(code,alternatives);
    const index = alternatives.indexOf(glyph);
    codes.set(glyph,code+(index || ''));
  }
  return text => text.replace(/\p{Script=Han}/gu, c => {
    const code = codes.get(c);
    if (!code) throw Error('Missing Cangjie for '+c);
    return [...code+'.'].map(x=>'[cj_'+x+']').join('');
  });
}

export function kana(text,reader) {
  return japaneseText(text).split(/([。、\s「」])/).map(piece=>{
    if (!piece || /^[。、\s「」]$/.test(piece)) return piece;
    const {reading,error}=JSON.parse(reader.read(piece));
    if (error || !reading || /<unk>/.test(reading)) throw Error('Missing Japanese reading for '+piece);
    return reading.replace(/[ァ-ヶ]/g,c=>String.fromCodePoint(c.codePointAt(0)-96));
  }).join('');
}

export function speechParts(input,maxLength) {
  const text = input.replace(/\s+/gu,' ').trim();
  if (!text) throw Error('Empty source span');
  const pieces=[];
  let remaining=text;
  while (remaining.length>maxLength) {
    const min=Math.max(1,Math.floor(maxLength*0.45));
    const part=remaining.slice(0,Math.min(maxLength,remaining.length-Math.floor(min/2)));
    const end=re=>[...part.matchAll(re)].at(-1)?.index+1;
    let split=[end(/[。！？]|[.!?](?=\s)/gu),end(/[,，;；:：、]/gu),end(/ /gu)].find(i=>i>=min);
    split??=part.length;
    if (/[\ud800-\udbff]/.test(remaining[split-1])) split--;
    while (/\p{M}/u.test(remaining[split]??'')) split++;
    pieces.push(remaining.slice(0,split));
    remaining=remaining.slice(split);
  }
  if (remaining) pieces.push(remaining);
  if (pieces.join('')!==text) throw Error('Incomplete source split');
  return pieces.map(p=>p.trim()).filter(Boolean);
}

export function plain(text) {
  return text.replace(/[“”„«»「」"]/gu,'').replace(/[’‘]/gu,"'").replace(/[–—]/gu,', ')
    .replace(/×/gu,' x ').replace(/[·]/gu,' ').replace(/，|、/gu,',').replace(/。/gu,'.')
    .replace(/：/gu,':').replace(/；/gu,';').replace(/？/gu,'?').replace(/！/gu,'!').trim();
}

// These neutral syllables are absent from the pinned F5 vocabulary.
export function f5Symbol(glyph, symbol) {
  const alternatives = {'个:ge':'ge4','桲:po':'po2','夫:fu':'fu1','：:：':':','；:；':'，'};
  return alternatives[glyph+':'+symbol] ?? symbol;
}

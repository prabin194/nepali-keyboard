export const INDEPENDENT_VOWELS: Record<string, string> = {
  a: 'अ', aa: 'आ', A: 'आ', i: 'इ', ee: 'ई', ii: 'ई', I: 'ई',
  u: 'उ', oo: 'ऊ', uu: 'ऊ', U: 'ऊ', e: 'ए', ai: 'ऐ', o: 'ओ', au: 'औ',
  ri: 'ऋ'
};

export const VOWEL_SIGNS: Record<string, string> = {
  a: '', aa: 'ा', A: 'ा', i: 'ि', ee: 'ी', ii: 'ी', I: 'ी',
  u: 'ु', oo: 'ू', uu: 'ू', U: 'ू', e: 'े', ai: 'ै', o: 'ो', au: 'ौ',
  ri: 'ृ'
};

export const CONSONANTS: Record<string, string> = {
  ksh: 'क्ष', x: 'क्ष', gy: 'ज्ञ', jn: 'ज्ञ', tr: 'त्र',
  chh: 'छ', Chh: 'छ', kh: 'ख', gh: 'घ', ch: 'च', Ch: 'छ', jh: 'झ',
  th: 'थ', dh: 'ध', Th: 'ठ', Dh: 'ढ', ph: 'फ', f: 'फ', bh: 'भ',
  sh: 'श', Sh: 'ष', NG: 'ङ', ng: 'ङ', ny: 'ञ',
  k: 'क', q: 'क', g: 'ग', c: 'च', j: 'ज', z: 'ज',
  T: 'ट', D: 'ड', N: 'ण', t: 'त', d: 'द', n: 'न',
  p: 'प', b: 'ब', m: 'म', y: 'य', r: 'र', l: 'ल',
  v: 'व', w: 'व', s: 'स', h: 'ह'
};

export const DEFAULT_SPECIAL_WORDS: Record<string, string> = {
  raj: 'राज', raaj: 'राज', raaz: 'राज', raja: 'राजा', raju: 'राजु',
  ram: 'राम', raam: 'राम', hari: 'हरि', shiva: 'शिव', sharma: 'शर्मा',
  acharya: 'आचार्य', raazacharya: 'राज आचार्य', shrestha: 'श्रेष्ठ',
  thapa: 'थापा', khadka: 'खड्का', karki: 'कार्की', gurung: 'गुरुङ',
  magar: 'मगर', tamang: 'तामाङ', adhikari: 'अधिकारी', gautam: 'गौतम',
  pokhrel: 'पोखरेल', pandey: 'पाण्डे', kumar: 'कुमार', kumari: 'कुमारी',
  prakash: 'प्रकाश', prasad: 'प्रसाद', narayan: 'नारायण', krishna: 'कृष्ण',
  laxmi: 'लक्ष्मी', lakshmi: 'लक्ष्मी', bishnu: 'विष्णु', vishnu: 'विष्णु',
  bijay: 'विजय', vijay: 'विजय', maya: 'माया', sita: 'सीता', gita: 'गीता',
  sunita: 'सुनिता', sanju: 'सन्जु', manoj: 'मनोज', puja: 'पूजा', pooja: 'पूजा',
  samjhana: 'सम्झना', namaste: 'नमस्ते', mero: 'मेरो', timro: 'तिम्रो',
  hamro: 'हाम्रो', naam: 'नाम', nam: 'नाम', ho: 'हो', ko: 'को', ma: 'मा',
  bata: 'बाट', lai: 'लाई'
};

export const CONSONANT_KEYS = Object.keys(CONSONANTS).sort((a, b) => b.length - a.length);
export const VOWEL_KEYS = Object.keys(VOWEL_SIGNS).sort((a, b) => b.length - a.length);
export const INDEPENDENT_VOWEL_KEYS = Object.keys(INDEPENDENT_VOWELS).sort((a, b) => b.length - a.length);

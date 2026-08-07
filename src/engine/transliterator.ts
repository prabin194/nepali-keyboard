import {
  CONSONANTS,
  CONSONANT_KEYS,
  DEFAULT_SPECIAL_WORDS,
  INDEPENDENT_VOWELS,
  INDEPENDENT_VOWEL_KEYS,
  VOWEL_KEYS,
  VOWEL_SIGNS
} from '../constants/devanagari';

export interface WordRange {
  start: number;
  end: number;
  word: string;
}

export interface TransliterationResult {
  value: string;
  caret: number;
  conversions: Array<{ original: string; converted: string }>;
}

function matchAt(str: string, index: number, keys: string[], map: Record<string, string>): string {
  for (const key of keys) {
    const slice = str.substr(index, key.length);
    const lowerKey = key.toLowerCase();
    if (slice === key && map.hasOwnProperty(key)) return key;
    if (slice.toLowerCase() === lowerKey) {
      if (map.hasOwnProperty(slice)) return slice;
      if (map.hasOwnProperty(lowerKey)) return lowerKey;
      if (map.hasOwnProperty(key)) return key;
    }
  }
  return '';
}

function processConsonantStep(
  word: string,
  i: number,
  consonantKey: string
): { text: string; nextIndex: number } {
  const consonant = CONSONANTS[consonantKey] || CONSONANTS[consonantKey.toLowerCase()];
  let nextIdx = i + consonantKey.length;

  const vowelKey = matchAt(word, nextIdx, VOWEL_KEYS, VOWEL_SIGNS);
  if (vowelKey) {
    const vowelSign = VOWEL_SIGNS[vowelKey] || VOWEL_SIGNS[vowelKey.toLowerCase()] || '';
    return { text: consonant + vowelSign, nextIndex: nextIdx + vowelKey.length };
  }

  const nextConsonant = matchAt(word, nextIdx, CONSONANT_KEYS, CONSONANTS);
  return { text: consonant + (nextConsonant ? '्' : ''), nextIndex: nextIdx };
}

export function transliterateWord(word: string, customWords: Record<string, string> = {}): string {
  if (!word || !/^[A-Za-z]+$/.test(word)) return word;

  const lower = word.toLowerCase();
  if (customWords[lower]) return customWords[lower];
  if (DEFAULT_SPECIAL_WORDS[lower]) return DEFAULT_SPECIAL_WORDS[lower];

  let output = '';
  let i = 0;

  while (i < word.length) {
    const consonantKey = matchAt(word, i, CONSONANT_KEYS, CONSONANTS);
    if (consonantKey) {
      const step = processConsonantStep(word, i, consonantKey);
      output += step.text;
      i = step.nextIndex;
      continue;
    }

    const indVowelKey = matchAt(word, i, INDEPENDENT_VOWEL_KEYS, INDEPENDENT_VOWELS);
    if (indVowelKey) {
      output += INDEPENDENT_VOWELS[indVowelKey] || INDEPENDENT_VOWELS[indVowelKey.toLowerCase()];
      i += indVowelKey.length;
      continue;
    }

    output += word.charAt(i);
    i++;
  }

  return output;
}

export function convertText(
  value: string,
  caretPosition = value.length,
  forceFinalWord = true,
  customWords: Record<string, string> = {}
): TransliterationResult {
  let result = '';
  let lastIndex = 0;
  let newCaret = caretPosition;
  const conversions: Array<{ original: string; converted: string }> = [];

  value.replace(/[A-Za-z]+/g, (match, offset) => {
    const end = offset + match.length;
    const cursorInside = caretPosition > offset && caretPosition < end;
    const hasSeparator = end < value.length && !/[A-Za-z]/.test(value.charAt(end));
    const shouldConvert = !cursorInside && (forceFinalWord || hasSeparator);

    result += value.slice(lastIndex, offset);

    if (shouldConvert) {
      const converted = transliterateWord(match, customWords);
      result += converted;
      if (converted !== match) conversions.push({ original: match, converted });
      if (end <= caretPosition) newCaret += converted.length - match.length;
    } else {
      result += match;
    }

    lastIndex = end;
    return match;
  });

  result += value.slice(lastIndex);
  return { value: result, caret: Math.max(0, newCaret), conversions };
}

export function getCurrentRomanWordRange(value: string, caret = value.length): WordRange {
  let start = caret;
  let end = caret;

  while (start > 0 && /[A-Za-z]/.test(value.charAt(start - 1))) start--;
  while (end < value.length && /[A-Za-z]/.test(value.charAt(end))) end++;

  return { start, end, word: value.slice(start, end) };
}

export function getSuggestions(word: string, customWords: Record<string, string> = {}): string[] {
  if (!word || !/^[A-Za-z]+$/.test(word)) return [];

  const suggestions: string[] = [];
  const converted = transliterateWord(word, customWords);
  if (converted && converted !== word) suggestions.push(converted);

  const lower = word.toLowerCase();
  const special = customWords[lower] || DEFAULT_SPECIAL_WORDS[lower];
  if (special && !suggestions.includes(special)) suggestions.push(special);

  return suggestions.slice(0, 3);
}

import {
  CONSONANTS,
  CONSONANT_KEYS,
  DEFAULT_SPECIAL_WORDS,
  INDEPENDENT_VOWELS,
  INDEPENDENT_VOWEL_KEYS,
  VOWEL_KEYS,
  VOWEL_SIGNS,
} from "../constants/devanagari";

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

interface MatchEntry {
  key: string;
  lowerKey: string;
  variants: string[];
  length: number;
}

interface MatchIndex {
  byFirstCode: Record<number, MatchEntry[]>;
  has: (key: string) => boolean;
}

function toLowerAsciiCode(code: number): number {
  return code >= 65 && code <= 90 ? code + 32 : code;
}

function isAsciiLetterCode(code: number): boolean {
  return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

function isAsciiDigitCode(code: number): boolean {
  return code >= 48 && code <= 57;
}

function isAsciiWordCode(code: number): boolean {
  return isAsciiLetterCode(code) || isAsciiDigitCode(code);
}

function isAsciiLetters(word: string): boolean {
  if (!word) return false;
  for (let i = 0; i < word.length; i++) {
    if (!isAsciiLetterCode(word.charCodeAt(i))) return false;
  }
  return true;
}

function isAsciiWordChars(word: string): boolean {
  if (!word) return false;
  for (let i = 0; i < word.length; i++) {
    if (!isAsciiWordCode(word.charCodeAt(i))) return false;
  }
  return true;
}

function isAsciiDigit(char: string): boolean {
  return char.length === 1 && isAsciiDigitCode(char.charCodeAt(0));
}

function equalsIgnoreCaseAt(str: string, index: number, key: string): boolean {
  if (index + key.length > str.length) return false;
  for (let i = 0; i < key.length; i++) {
    if (
      toLowerAsciiCode(str.charCodeAt(index + i)) !==
      toLowerAsciiCode(key.charCodeAt(i))
    ) {
      return false;
    }
  }
  return true;
}

function equalsExactAt(str: string, index: number, key: string): boolean {
  if (index + key.length > str.length) return false;
  for (let i = 0; i < key.length; i++) {
    if (str.charCodeAt(index + i) !== key.charCodeAt(i)) return false;
  }
  return true;
}

function buildMatchIndex(
  keys: string[],
  map: Record<string, string>,
): MatchIndex {
  const byLowerKey = new Map<string, string[]>();
  for (const key of keys) {
    const lowerKey = key.toLowerCase();
    const variants = byLowerKey.get(lowerKey);
    if (variants) variants.push(key);
    else byLowerKey.set(lowerKey, [key]);
  }

  const byFirstCode: Record<number, MatchEntry[]> = {};
  for (const key of keys) {
    const lowerKey = key.toLowerCase();
    const code = toLowerAsciiCode(key.charCodeAt(0));
    const entry: MatchEntry = {
      key,
      lowerKey,
      variants: byLowerKey.get(lowerKey)!,
      length: key.length,
    };
    const bucket = byFirstCode[code];
    if (bucket) bucket.push(entry);
    else byFirstCode[code] = [entry];
  }

  return {
    byFirstCode,
    has: (key) => Object.prototype.hasOwnProperty.call(map, key),
  };
}

function matchAt(str: string, index: number, indexData: MatchIndex): string {
  if (index >= str.length) return "";
  const bucket = indexData.byFirstCode[toLowerAsciiCode(str.charCodeAt(index))];
  if (!bucket) return "";

  for (let b = 0; b < bucket.length; b++) {
    const entry = bucket[b];
    if (!equalsIgnoreCaseAt(str, index, entry.key)) continue;

    for (let v = 0; v < entry.variants.length; v++) {
      const variant = entry.variants[v];
      if (
        variant.length === entry.length &&
        equalsExactAt(str, index, variant) &&
        indexData.has(variant)
      ) {
        return variant;
      }
    }
    if (indexData.has(entry.lowerKey)) return entry.lowerKey;
    if (indexData.has(entry.key)) return entry.key;
  }
  return "";
}

const CONSONANT_INDEX = buildMatchIndex(CONSONANT_KEYS, CONSONANTS);
const VOWEL_INDEX = buildMatchIndex(VOWEL_KEYS, VOWEL_SIGNS);
const INDEPENDENT_VOWEL_INDEX = buildMatchIndex(
  INDEPENDENT_VOWEL_KEYS,
  INDEPENDENT_VOWELS,
);

function processConsonantStep(
  word: string,
  i: number,
  consonantKey: string,
): { text: string; nextIndex: number } {
  const consonant =
    CONSONANTS[consonantKey] || CONSONANTS[consonantKey.toLowerCase()];
  let nextIdx = i + consonantKey.length;

  const vowelKey = matchAt(word, nextIdx, VOWEL_INDEX);
  if (vowelKey) {
    const vowelSign =
      VOWEL_SIGNS[vowelKey] || VOWEL_SIGNS[vowelKey.toLowerCase()] || "";
    return {
      text: consonant + vowelSign,
      nextIndex: nextIdx + vowelKey.length,
    };
  }

  const nextConsonant = matchAt(word, nextIdx, CONSONANT_INDEX);
  return { text: consonant + (nextConsonant ? "्" : ""), nextIndex: nextIdx };
}

function transliteratePhonetic(
  word: string,
  customWords: Record<string, string> = {},
): string {
  let output = "";
  let i = 0;

  while (i < word.length) {
    const char = word.charAt(i);
    if (isAsciiDigit(char)) {
      output += customWords[char] || DEFAULT_SPECIAL_WORDS[char] || char;
      i++;
      continue;
    }

    const consonantKey = matchAt(word, i, CONSONANT_INDEX);
    if (consonantKey) {
      const step = processConsonantStep(word, i, consonantKey);
      output += step.text;
      i = step.nextIndex;
      continue;
    }

    const indVowelKey = matchAt(word, i, INDEPENDENT_VOWEL_INDEX);
    if (indVowelKey) {
      output +=
        INDEPENDENT_VOWELS[indVowelKey] ||
        INDEPENDENT_VOWELS[indVowelKey.toLowerCase()];
      i += indVowelKey.length;
      continue;
    }

    output += word.charAt(i);
    i++;
  }

  return output;
}

export function transliterateWord(
  word: string,
  customWords: Record<string, string> = {},
): string {
  if (!isAsciiWordChars(word)) return word;

  const lower = word.toLowerCase();
  if (customWords[lower]) return customWords[lower];
  if (DEFAULT_SPECIAL_WORDS[lower]) return DEFAULT_SPECIAL_WORDS[lower];

  return transliteratePhonetic(word, customWords);
}

export function convertText(
  value: string,
  caretPosition = value.length,
  forceFinalWord = true,
  customWords: Record<string, string> = {},
): TransliterationResult {
  let result = "";
  let lastIndex = 0;
  let newCaret = caretPosition;
  const conversions: Array<{ original: string; converted: string }> = [];

  const wordPattern = /[A-Za-z0-9]+/g;
  let match: RegExpExecArray | null;
  while ((match = wordPattern.exec(value)) !== null) {
    const words = match[0];
    const offset = match.index;
    const end = offset + words.length;
    const cursorInside = caretPosition > offset && caretPosition < end;
    const hasSeparator =
      end < value.length && !isAsciiWordCode(value.charCodeAt(end));
    const shouldConvert = !cursorInside && (forceFinalWord || hasSeparator);

    result += value.slice(lastIndex, offset);

    if (shouldConvert) {
      const converted = transliterateWord(words, customWords);
      result += converted;
      if (converted !== words) conversions.push({ original: words, converted });
      if (end <= caretPosition) newCaret += converted.length - words.length;
    } else {
      result += words;
    }

    lastIndex = end;
  }

  result += value.slice(lastIndex);
  return { value: result, caret: Math.max(0, newCaret), conversions };
}

export function getCurrentRomanWordRange(
  value: string,
  caret = value.length,
): WordRange {
  let start = caret;
  let end = caret;

  while (start > 0 && isAsciiLetterCode(value.charCodeAt(start - 1))) start--;
  while (end < value.length && isAsciiLetterCode(value.charCodeAt(end))) end++;

  return { start, end, word: value.slice(start, end) };
}

export function getSuggestions(
  word: string,
  customWords: Record<string, string> = {},
): string[] {
  if (!isAsciiLetters(word)) return [];

  const suggestions: string[] = [];
  const lower = word.toLowerCase();
  const special = customWords[lower] || DEFAULT_SPECIAL_WORDS[lower];
  if (special) suggestions.push(special);

  const phonetic = transliteratePhonetic(word, customWords);
  if (phonetic && phonetic !== word && !suggestions.includes(phonetic))
    suggestions.push(phonetic);

  return suggestions.slice(0, 3);
}

import {
  convertToUnicode,
  nepaliInput,
  preetiToUnicode,
} from "../dist/index.mjs";

function parseArgs(argv) {
  const options = { iterations: 3000, seed: 0x5eed1234 };
  for (const arg of argv) {
    const [key, value] = arg.replace(/^--/, "").split("=");
    if (key === "iterations" && value)
      options.iterations = Math.max(1, Number(value) || 1);
    if (key === "seed" && value) options.seed = Number(value) >>> 0;
  }
  return options;
}

function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

const options = parseArgs(process.argv.slice(2));
const random = createRandom(options.seed);
const pick = (items) => items[Math.floor(random() * items.length)];

// Shared post-processing alphabet: converters must agree for reph, letter L and
// wrong-ee contexts. Symbol-table differences are exercised separately below.
const postAlphabet = [
  "क",
  "ख",
  "ग",
  "च",
  "ज",
  "त",
  "द",
  "न",
  "प",
  "ब",
  "म",
  "र",
  "ल",
  "व",
  "स",
  "ह",
  "ा",
  "ि",
  "ी",
  "ु",
  "ू",
  "े",
  "ै",
  "ो",
  "ौ",
  "्",
  "ं",
  "ँ",
  "ः",
  "ृ",
  "{",
  "l",
  "=",
  "।",
  " ",
];
// Devanagari multi-character entries in the symbol tables. Their duplicate/overlap
// handling intentionally differs between the legacy-loop Unicode converter and the
// Preeti split/join converter, so post-processing parity fuzzing skips those keys.
const SYMBOL_TABLE_KEYS = [
  "्ा",
  "्ो",
  "्ौ",
  "अो",
  "अा",
  "आै",
  "आे",
  "ाो",
  "ाॅ",
  "ंु",
  "ेे",
  "अै",
  "अे",
  "ंा",
  "अॅ",
  "ाै",
  "ैा",
  "ंृ",
  "ँा",
  "ँू",
  "ेा",
  "ंे",
];
const hasSymbolTableKey = (text) =>
  SYMBOL_TABLE_KEYS.some((key) => text.includes(key));
const parityCorpus = [
  "g]kfn.",
  "k|m",
  "cf‘f",
  "l",
  "ि्क",
  "र{",
  "N˜",
  "cf}",
  "sf7df8f}+",
  "cfof]hgf",
  "d]/f]",
  "k|s[of",
  "ljBfno",
  "ख",
];
const translitAlphabet =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,@_-/:";

let parityCases = 0;
for (const sample of parityCorpus) {
  if (preetiToUnicode(sample) !== convertToUnicode(sample)) {
    throw new Error(
      `Preeti/Unicode parity mismatch for corpus sample ${JSON.stringify(sample)}`,
    );
  }
  parityCases++;
}

let translitCases = 0;
let maxOutputLength = 0;
const started = performance.now();

for (let i = 0; i < options.iterations; i++) {
  let post = "";
  do {
    post = "";
    const postLength = 1 + Math.floor(random() * 16);
    for (let j = 0; j < postLength; j++) post += pick(postAlphabet);
  } while (hasSymbolTableKey(post));
  const preeti = preetiToUnicode(post);
  const unicode = convertToUnicode(post);
  if (preeti !== unicode) {
    throw new Error(
      `Preeti/Unicode parity mismatch for ${JSON.stringify(post)}: ${JSON.stringify(preeti)} !== ${JSON.stringify(unicode)}`,
    );
  }
  if (preetiToUnicode(post) !== preeti) {
    throw new Error(
      `Preeti conversion is not deterministic for ${JSON.stringify(post)}`,
    );
  }
  parityCases++;

  let text = "";
  const length = Math.floor(random() * 80);
  for (let j = 0; j < length; j++) text += pick(translitAlphabet);
  const result = nepaliInput.convertText(text);
  if (typeof result.value !== "string") {
    throw new Error(
      `convertText returned a non-string for ${JSON.stringify(text)}`,
    );
  }
  if (
    !Number.isInteger(result.caret) ||
    result.caret < 0 ||
    result.caret > result.value.length
  ) {
    throw new Error(
      `convertText returned an invalid caret ${result.caret} for ${JSON.stringify(text)}`,
    );
  }
  const again = nepaliInput.convertText(text);
  if (again.value !== result.value || again.caret !== result.caret) {
    throw new Error(
      `convertText is not deterministic for ${JSON.stringify(text)}`,
    );
  }
  maxOutputLength = Math.max(maxOutputLength, result.value.length);
  translitCases++;
}

const elapsed = performance.now() - started;
console.log(
  `Fuzz passed: seed=${options.seed}, iterations=${options.iterations}, ` +
    `parityCases=${parityCases}, translitCases=${translitCases}, ` +
    `maxOutputLength=${maxOutputLength}, elapsed=${elapsed.toFixed(1)}ms`,
);

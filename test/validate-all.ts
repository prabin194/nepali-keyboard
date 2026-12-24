import assert from "node:assert/strict";
import {
  nepaliInput,
  NepaliInputManager,
  preetiToUnicode,
  convertToUnicode,
} from "../dist/index.mjs";

console.log("=== RUNNING COMPREHENSIVE INTERNAL VALIDATION (v1.4.1) ===\n");

// ----------------------------------------------------
// 1. TEST PREETI TO UNICODE CONVERSION
// ----------------------------------------------------
console.log("1. Testing Preeti to Unicode Conversion...");

const preetiTestCases = [
  { input: "k|m", expected: "फ्र" },
  { input: "g]kfn", expected: "नेपाल" },
  { input: "g]kfnL", expected: "नेपाली" },
  { input: "dfgj clwsf/", expected: "मानव अधिकार" },
  { input: "cg';\"rL", expected: "अनुसूची" },
];

preetiTestCases.forEach(({ input, expected }, idx) => {
  const result = preetiToUnicode(input);
  console.log(
    `   [Test ${idx + 1}] Preeti: "${input}" => Unicode: "${result}"`,
  );
  assert.equal(result, expected, `Failed Preeti conversion for "${input}"`);
});
console.log("   ✓ Preeti to Unicode conversion PASSED!\n");

// ----------------------------------------------------
// 2. TEST CONVERT TO UNICODE (SYMBOL MAPPING)
// ----------------------------------------------------
console.log("2. Testing convertToUnicode (Symbol Mapping)...");

const symbolTestCases = [
  { input: "k|m", expected: "फ्र" },
  { input: "g]kfn", expected: "नेपाल" },
  { input: "g]kfnL", expected: "नेपाली" },
];

symbolTestCases.forEach(({ input, expected }, idx) => {
  const result = convertToUnicode(input);
  console.log(
    `   [Test ${idx + 1}] Symbol: "${input}" => Unicode: "${result}"`,
  );
  assert.equal(result, expected, `Failed Symbol conversion for "${input}"`);
});
console.log("   ✓ convertToUnicode PASSED!\n");

// ----------------------------------------------------
// 3. TEST NEPALI INPUT TRANSLITERATION (ROMANIZED & NEPANGLISH)
// ----------------------------------------------------
console.log(
  "3. Testing Nepali Input Romanized & Nepanglish Transliteration...",
);

const romanizedWordCases = [
  { input: "namaste", expected: "नमस्ते" },
  { input: "ram", expected: "राम" },
  { input: "sharma", expected: "शर्मा" },
  { input: "mero", expected: "मेरो" },
  { input: "naam", expected: "नाम" },
  { input: "thapa", expected: "थापा" },
  { input: "gurung", expected: "गुरुङ" },
  { input: "adhikari", expected: "अधिकारी" },
  { input: "paudel", expected: "पौडेल" },
  { input: "poudel", expected: "पौडेल" },
  { input: "baglung", expected: "बागलुङ" },
  { input: "kathmandu", expected: "काठमाडौं" },
];

romanizedWordCases.forEach(({ input, expected }, idx) => {
  const result = nepaliInput.transliterateWord(input);
  console.log(
    `   [Test ${idx + 1}] Romanized: "${input}" => Devanagari: "${result}"`,
  );
  assert.equal(result, expected, `Failed transliteration for "${input}"`);
});
console.log("   ✓ Romanized word transliteration PASSED!\n");

// ----------------------------------------------------
// 4. TEST FULL SENTENCE CONVERSION (NEPANGLISH)
// ----------------------------------------------------
console.log("4. Testing Full Sentence Conversion (Nepanglish & Formal)...");

const sentenceCases = [
  { input: "mero naam ram paudel ho", expected: "मेरो नाम राम पौडेल हो" },
  { input: "namaste, mero naam ram ho.", expected: "नमस्ते, मेरो नाम राम हो." },
  { input: "k xa haalkhabar", expected: "के छ हालखबर" },
];

sentenceCases.forEach(({ input, expected }, idx) => {
  const result = nepaliInput.convertText(input);
  console.log(`   [Test ${idx + 1}] Sentence: "${input}"`);
  console.log(`            Result: "${result.value}"`);
  assert.equal(
    result.value,
    expected,
    `Failed sentence conversion for "${input}"`,
  );
});
console.log("   ✓ Full sentence conversion PASSED!\n");

// ----------------------------------------------------
// 5. TEST TRADITIONAL KEYBOARD MAPPING
// ----------------------------------------------------
console.log("5. Testing Traditional Keyboard Layout Mapping...");

const manager = new NepaliInputManager({ enabled: true, mode: "traditional" });
assert.equal(manager.getMode(), "traditional");
assert.equal(manager.transliterateWord("1"), "१");
console.log("   ✓ Traditional mode initialization PASSED!\n");

console.log("====================================================");
console.log("SUCCESS: ALL 3 CORE MODULES VALIDATED & WORKING 100%!");
console.log("====================================================");

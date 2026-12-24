import {
  convertToUnicode,
  nepaliInput,
  preetiToUnicode,
} from "../dist/index.mjs";

function measure(label, iterations, fn) {
  // Warm up the JIT before timing.
  for (let i = 0; i < Math.min(20, iterations); i++) fn();
  const started = performance.now();
  for (let i = 0; i < iterations; i++) fn();
  const elapsed = performance.now() - started;
  const perOp = elapsed / iterations;
  const opsPerSecond = perOp > 0 ? 1000 / perOp : Infinity;
  return { label, iterations, totalMs: elapsed, perOpMs: perOp, opsPerSecond };
}

const romanizedSample = "namaste ram. mero naam ram ho. aaja din ramro cha. ";
const romanizedText = romanizedSample.repeat(80);
const preetiSample = "g]kfn. sf7df8f}+ d]/f] b]z xf] . ";
const preetiText = preetiSample.repeat(350);
const unicodeSample = "नेपाल। काठमाडौं मेरो देश हो। ";

const rows = [
  measure("transliterateWord(namaste)", 20000, () =>
    nepaliInput.transliterateWord("namaste"),
  ),
  measure(`convertText(${romanizedText.length} chars, romanized)`, 200, () =>
    nepaliInput.convertText(romanizedText),
  ),
  measure(`preetiToUnicode(${preetiText.length} chars)`, 100, () =>
    preetiToUnicode(preetiText),
  ),
  measure(`convertToUnicode(${preetiText.length} chars)`, 100, () =>
    convertToUnicode(preetiText),
  ),
  measure(
    `convertToUnicode(${unicodeSample.length} chars unicode)`,
    10000,
    () => convertToUnicode(unicodeSample),
  ),
];

const pad = (value, width) => String(value).padEnd(width);
console.log(
  `${pad("benchmark", 48)} ${pad("iterations", 10)} ${pad("total ms", 10)} ${pad("ms/op", 10)} ops/sec`,
);
for (const row of rows) {
  console.log(
    `${pad(row.label, 48)} ${pad(row.iterations, 10)} ${pad(row.totalMs.toFixed(2), 10)} ` +
      `${pad(row.perOpMs.toFixed(4), 10)} ${row.opsPerSecond.toFixed(0)}`,
  );
}

import {
  CONVERTER_REPLACEMENTS,
  CONVERTER_SYMBOLS,
  replacePostSymbols,
} from "./constants/converter-rules";
import {
  replaceLetterL,
  replaceReph,
  replaceWrongEe,
} from "./constants/converter-post";

// Built once: replacement order intentionally mirrors the original Object.entries ordering
// (integer-like keys first, then insertion order, last duplicate wins).
const SYMBOL_REPLACEMENTS: Array<[string, string]> = (() => {
  const symbolMap: Record<string, string> = {};
  for (let i = 0; i < CONVERTER_SYMBOLS.length; i++) {
    symbolMap[CONVERTER_SYMBOLS[i]] = CONVERTER_REPLACEMENTS[i];
  }
  return Object.entries(symbolMap);
})();

interface RuleOp {
  kind: "rule";
  symbol: string;
  replacement: string;
}

interface BatchOp {
  kind: "batch";
  pattern: RegExp;
  replacements: Record<string, string>;
}

type ReplacementOp = RuleOp | BatchOp;

const escapeRegExp = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Consecutive single-character rules can be applied in one pass as long as no earlier
// rule in the batch produces the input character of a later rule in the same batch.
const REPLACEMENT_OPS: ReplacementOp[] = (() => {
  const ops: ReplacementOp[] = [];
  let batch: Record<string, string> | null = null;

  const flushBatch = () => {
    if (!batch) return;
    const keys = Object.keys(batch);
    if (keys.length) {
      ops.push({
        kind: "batch",
        pattern: new RegExp(keys.map(escapeRegExp).join("|"), "g"),
        replacements: batch,
      });
    }
    batch = null;
  };

  for (let i = 0; i < SYMBOL_REPLACEMENTS.length; i++) {
    const [symbol, replacement] = SYMBOL_REPLACEMENTS[i];
    if (symbol.length !== 1) {
      flushBatch();
      ops.push({ kind: "rule", symbol, replacement });
      continue;
    }

    if (!batch) batch = {};
    if (Object.prototype.hasOwnProperty.call(batch, symbol)) continue;

    let conflicts = false;
    for (const existing in batch) {
      if (batch[existing].indexOf(symbol) !== -1) {
        conflicts = true;
        break;
      }
    }
    if (conflicts) {
      flushBatch();
      batch = {};
    }
    batch[symbol] = replacement;
  }
  flushBatch();
  return ops;
})();

const replaceSymbols = (chunk: string): string => {
  let modifiedChunk = chunk;

  for (let i = 0; i < REPLACEMENT_OPS.length; i++) {
    const op = REPLACEMENT_OPS[i];
    if (op.kind === "batch") {
      const replacements = op.replacements;
      modifiedChunk = modifiedChunk.replace(
        op.pattern,
        (char) => replacements[char],
      );
    } else {
      if (modifiedChunk.indexOf(op.symbol) === -1) continue;
      modifiedChunk = modifiedChunk.split(op.symbol).join(op.replacement);
    }
  }

  modifiedChunk = replaceLetterL(modifiedChunk);
  modifiedChunk = replaceWrongEe(modifiedChunk);
  modifiedChunk = replaceReph(modifiedChunk);

  return replacePostSymbols(modifiedChunk);
};

export const preetiToUnicode = (textToConvert: string): string => {
  if (textToConvert === "") return "";
  return replaceSymbols(textToConvert);
};

export default preetiToUnicode;

import {
  replacePostSymbols,
  UNICODE_SYMBOL_PAIRS,
} from "./constants/converter-rules";
import {
  replaceLetterL,
  replaceReph,
  replaceWrongEe,
} from "./constants/converter-post";

// Pairs whose replacement can create/destroy or overlap occurrences in a way that
// differs from a simple split/join (the original loop searches with index + 1).
// Same-length pairs are simulated with a Fenwick tree over match positions;
// 2 -> 0/1 shrink pairs are simulated over a linked list of surviving characters.
const UNSAFE_SYMBOLS = new Set([
  "'m",
  "]m",
  "Fmf",
  "Fm",
  "्ा",
  "ाो",
  "ेे",
  "ंु",
  "ंा",
  "ंृ",
  "ँा",
  "ँू",
  "ंे",
]);

function bitAdd(bit: Int32Array, position: number, delta: number): void {
  for (let i = position + 1; i < bit.length; i += i & -i) {
    bit[i] += delta;
  }
}

function bitSum(bit: Int32Array, count: number): number {
  let total = 0;
  for (let i = count; i > 0; i -= i & -i) {
    total += bit[i];
  }
  return total;
}

function bitKth(bit: Int32Array, k: number): number {
  let position = 0;
  let step = 1;
  while (step << 1 < bit.length) step <<= 1;
  for (; step > 0; step >>= 1) {
    const next = position + step;
    if (next < bit.length && bit[next] < k) {
      position = next;
      k -= bit[next];
    }
  }
  return position;
}

function buildBit(flags: Uint8Array): Int32Array {
  const length = flags.length;
  const bit = new Int32Array(length + 1);
  for (let i = 1; i <= length; i++) {
    bit[i] += flags[i - 1];
    const parent = i + (i & -i);
    if (parent <= length) bit[parent] += bit[i];
  }
  return bit;
}

function replaceBulk(
  input: string,
  symbol: string,
  replacement: string,
): string {
  if (input.indexOf(symbol) === -1) return input;
  return input.split(symbol).join(replacement);
}

function replaceFallback(
  input: string,
  symbol: string,
  replacement: string,
): string {
  let result = input;
  let index = result.indexOf(symbol);
  while (index !== -1) {
    result = result.replace(symbol, replacement);
    index = result.indexOf(symbol, index + 1);
  }
  return result;
}

function replaceSameLengthExact(
  input: string,
  symbol: string,
  replacement: string,
): string {
  const length = input.length;
  const symbolLength = symbol.length;
  if (length < symbolLength || input.indexOf(symbol) === -1) return input;

  const matchCount = length - symbolLength + 1;
  const chars = input.split("");
  const flags = new Uint8Array(matchCount);

  for (let i = 0; i < matchCount; i++) {
    let matched = true;
    for (let j = 0; j < symbolLength; j++) {
      if (chars[i + j] !== symbol.charAt(j)) {
        matched = false;
        break;
      }
    }
    if (matched) flags[i] = 1;
  }

  const bit = buildBit(flags);

  const matchesAt = (index: number): boolean => {
    if (index < 0 || index >= matchCount) return false;
    for (let j = 0; j < symbolLength; j++) {
      if (chars[index + j] !== symbol.charAt(j)) return false;
    }
    return true;
  };

  const updateRange = (from: number, to: number): void => {
    const start = Math.max(0, from);
    const end = Math.min(matchCount - 1, to);
    for (let i = start; i <= end; i++) {
      const nowMatches = matchesAt(i);
      if ((flags[i] === 1) !== nowMatches) {
        flags[i] = nowMatches ? 1 : 0;
        bitAdd(bit, i, nowMatches ? 1 : -1);
      }
    }
  };

  let searchStart = 0;
  while (searchStart < matchCount) {
    const total = bitSum(bit, matchCount);
    if (total === 0) break;
    const before = bitSum(bit, searchStart);
    if (before >= total) break;

    const matchPosition = bitKth(bit, before + 1);
    const firstPosition = bitKth(bit, 1);

    for (let j = 0; j < symbolLength; j++) {
      chars[firstPosition + j] = replacement.charAt(j);
    }
    updateRange(
      firstPosition - symbolLength + 1,
      firstPosition + symbolLength - 1,
    );
    searchStart = matchPosition + 1;
  }

  return chars.join("");
}

function replaceShrinkExact(
  input: string,
  symbol: string,
  replacement: string,
): string {
  const length = input.length;
  if (length < 2 || input.indexOf(symbol) === -1) return input;

  const symbol0 = symbol.charAt(0);
  const symbol1 = symbol.charAt(1);
  const replacementLength = replacement.length;
  const replacementChar = replacementLength > 0 ? replacement.charAt(0) : "";

  const chars = input.split("");
  const aliveFlags = new Uint8Array(length);
  aliveFlags.fill(1);

  // All nodes are alive initially, so Fenwick tree values are i & -i.
  const aliveBit = new Int32Array(length + 1);
  for (let i = 1; i <= length; i++) aliveBit[i] = i & -i;
  let aliveCount = length;

  const previous = new Int32Array(length);
  const next = new Int32Array(length);
  for (let i = 0; i < length; i++) {
    previous[i] = i > 0 ? i - 1 : -1;
    next[i] = i + 1 < length ? i + 1 : -1;
  }
  let head = length > 0 ? 0 : -1;

  const isAlive = (node: number): boolean =>
    node >= 0 && node < length && aliveFlags[node] === 1;

  const matchesAt = (node: number): boolean => {
    if (!isAlive(node) || chars[node] !== symbol0) return false;
    const nextNode = next[node];
    return nextNode !== -1 && chars[nextNode] === symbol1;
  };

  const occurrenceFlags = new Uint8Array(length);
  for (let i = 0; i < length; i++) {
    if (matchesAt(i)) occurrenceFlags[i] = 1;
  }
  const occurrenceBit = buildBit(occurrenceFlags);

  const setOccurrence = (node: number, value: boolean): void => {
    if (node < 0 || node >= length) return;
    const nextValue = value && isAlive(node);
    const was = occurrenceFlags[node] === 1;
    if (was !== nextValue) {
      occurrenceFlags[node] = nextValue ? 1 : 0;
      bitAdd(occurrenceBit, node, nextValue ? 1 : -1);
    }
  };

  const refresh = (node: number): void => {
    if (isAlive(node)) setOccurrence(node, matchesAt(node));
  };

  const remove = (node: number): void => {
    const before = previous[node];
    const after = next[node];
    setOccurrence(node, false);
    if (before !== -1) next[before] = after;
    else head = after;
    if (after !== -1) previous[after] = before;
    aliveFlags[node] = 0;
    bitAdd(aliveBit, node, -1);
    aliveCount--;
    previous[node] = -2;
    next[node] = -2;
    refresh(before);
  };

  let searchStart = 0;
  while (searchStart < aliveCount) {
    const totalOccurrences = bitSum(occurrenceBit, length);
    if (totalOccurrences === 0) break;

    const startNode = bitKth(aliveBit, searchStart + 1);
    const beforeStart = bitSum(occurrenceBit, startNode);
    if (beforeStart >= totalOccurrences) break;

    const matchNode = bitKth(occurrenceBit, beforeStart + 1);
    const matchIndex = bitSum(aliveBit, matchNode);
    const firstNode = bitKth(occurrenceBit, 1);
    const firstNext = next[firstNode];
    const firstPrevious = previous[firstNode];
    const afterFirstNext = firstNext !== -1 ? next[firstNext] : -1;

    if (replacementLength === 0) {
      remove(firstNext);
      remove(firstNode);
    } else {
      chars[firstNode] = replacementChar;
      setOccurrence(firstNode, matchesAt(firstNode));
      refresh(firstPrevious);
      remove(firstNext);
    }
    refresh(afterFirstNext);
    searchStart = matchIndex + 1;
  }

  const output: string[] = [];
  let current = head;
  while (current !== -1) {
    output.push(chars[current]);
    current = next[current];
  }
  return output.join("");
}

function replacePair(
  input: string,
  symbol: string,
  replacement: string,
): string {
  if (!UNSAFE_SYMBOLS.has(symbol)) {
    return replaceBulk(input, symbol, replacement);
  }
  if (symbol.length === replacement.length) {
    return replaceSameLengthExact(input, symbol, replacement);
  }
  if (symbol.length === 2 && replacement.length <= 1) {
    return replaceShrinkExact(input, symbol, replacement);
  }
  return replaceFallback(input, symbol, replacement);
}

const replaceSymbols = (textToConvert: string): string => {
  let result = textToConvert;

  if (result !== "") {
    for (
      let symbolIdx = 0;
      symbolIdx < UNICODE_SYMBOL_PAIRS.length;
      symbolIdx++
    ) {
      const [symbol, replacement] = UNICODE_SYMBOL_PAIRS[symbolIdx];
      result = replacePair(result, symbol, replacement);
    }

    result = replaceLetterL(result);
    result = replaceWrongEe(result);
    result = replaceReph(result);
    result = replacePostSymbols(result);
  }

  return result;
};

export const convertToUnicode = (textToConvert: string): string => {
  return replaceSymbols(textToConvert);
};

export default convertToUnicode;

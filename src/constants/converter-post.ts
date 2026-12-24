// Shared post-processing used by both preetiToUnicode and convertToUnicode so
// context-sensitive reordering behaves identically in both converters.

const SET_OF_MATRAS = "ा ि ी ु ू ृ े ै ो ौ ं : ँ ॅ";

class MinHeap {
  private values: number[] = [];

  public get size(): number {
    return this.values.length;
  }

  public peek(): number {
    return this.values[0];
  }

  public push(value: number): void {
    const values = this.values;
    values.push(value);
    let index = values.length - 1;
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (values[parent] <= values[index]) break;
      const swap = values[parent];
      values[parent] = values[index];
      values[index] = swap;
      index = parent;
    }
  }

  public pop(): number {
    const values = this.values;
    const top = values[0];
    const last = values.pop() as number;
    if (values.length > 0) {
      values[0] = last;
      let index = 0;
      for (;;) {
        const left = index * 2 + 1;
        const right = left + 1;
        let smallest = index;
        if (left < values.length && values[left] < values[smallest])
          smallest = left;
        if (right < values.length && values[right] < values[smallest])
          smallest = right;
        if (smallest === index) break;
        const swap = values[smallest];
        values[smallest] = values[index];
        values[index] = swap;
        index = smallest;
      }
    }
    return top;
  }
}

export function replaceLetterL(input: string): string {
  if (input.indexOf("l") === -1) return input;

  const chars = input.split("");
  const length = chars.length;
  const buckets = new Map<string, MinHeap>();
  const positions = new Array<string | null>(length).fill(null);
  const allPositions = new Uint8Array(length);
  const ALL_KEY = "\u0001";

  const push = (key: string, position: number): void => {
    let heap = buckets.get(key);
    if (!heap) {
      heap = new MinHeap();
      buckets.set(key, heap);
    }
    heap.push(position);
  };

  const keyAt = (index: number): string | null => {
    if (index < 0 || index >= length || chars[index] !== "l") return null;
    return index + 1 < length ? chars[index + 1] : "";
  };

  const update = (index: number): void => {
    if (index < 0 || index >= length) return;
    const key = keyAt(index);
    if (positions[index] !== key) {
      positions[index] = key;
      if (key !== null) push(key, index);
    }
    const inAll = key === null ? 0 : 1;
    if (allPositions[index] !== inAll) {
      allPositions[index] = inAll;
      if (inAll === 1) push(ALL_KEY, index);
    }
  };

  for (let i = 0; i < length; i++) update(i);

  const firstInBucket = (key: string): number => {
    const heap = buckets.get(key);
    if (!heap) return -1;
    while (heap.size > 0 && positions[heap.peek()] !== key) heap.pop();
    return heap.size > 0 ? heap.peek() : -1;
  };

  const firstL = (): number => {
    const heap = buckets.get(ALL_KEY);
    if (!heap) return -1;
    while (heap.size > 0 && allPositions[heap.peek()] !== 1) heap.pop();
    return heap.size > 0 ? heap.peek() : -1;
  };

  let searchStart = 0;
  while (searchStart < length) {
    let position = searchStart;
    while (position < length && chars[position] !== "l") position++;
    if (position >= length) break;

    const nextChar = position + 1 < length ? chars[position + 1] : "";
    let replaceAt: number;
    if (nextChar === "") {
      replaceAt = firstL();
      chars[replaceAt] = "ि";
    } else {
      replaceAt = firstInBucket(nextChar);
      chars[replaceAt] = nextChar;
      chars[replaceAt + 1] = "ि";
    }

    update(replaceAt - 1);
    update(replaceAt);
    update(replaceAt + 1);
    searchStart = position + 1;
  }

  return chars.join("");
}

export function replaceWrongEe(input: string): string {
  if (input.indexOf("ि्") === -1) return input;

  const chars = input.split("");
  const length = chars.length;
  const buckets = new Map<string, MinHeap>();
  const positions = new Array<string | null>(length).fill(null);
  const allPositions = new Uint8Array(length);
  const ALL_KEY = "\u0001";

  const push = (key: string, position: number): void => {
    let heap = buckets.get(key);
    if (!heap) {
      heap = new MinHeap();
      buckets.set(key, heap);
    }
    heap.push(position);
  };

  const hasPair = (index: number): boolean =>
    index >= 0 &&
    index + 1 < length &&
    chars[index] === "ि" &&
    chars[index + 1] === "्";

  const keyAt = (index: number): string | null => {
    if (!hasPair(index)) return null;
    return index + 2 < length ? chars[index + 2] : "";
  };

  const update = (index: number): void => {
    if (index < 0 || index >= length) return;
    const key = keyAt(index);
    if (positions[index] !== key) {
      positions[index] = key;
      if (key !== null) push(key, index);
    }
    const inAll = key === null ? 0 : 1;
    if (allPositions[index] !== inAll) {
      allPositions[index] = inAll;
      if (inAll === 1) push(ALL_KEY, index);
    }
  };

  for (let i = 0; i < length; i++) update(i);

  const firstInBucket = (key: string): number => {
    const heap = buckets.get(key);
    if (!heap) return -1;
    while (heap.size > 0 && positions[heap.peek()] !== key) heap.pop();
    return heap.size > 0 ? heap.peek() : -1;
  };

  const firstPair = (): number => {
    const heap = buckets.get(ALL_KEY);
    if (!heap) return -1;
    while (heap.size > 0 && allPositions[heap.peek()] !== 1) heap.pop();
    return heap.size > 0 ? heap.peek() : -1;
  };

  let searchStart = 0;
  while (searchStart + 1 < length) {
    let position = searchStart;
    while (
      position + 1 < length &&
      !(chars[position] === "ि" && chars[position + 1] === "्")
    ) {
      position++;
    }
    if (position + 1 >= length) break;

    const nextChar = position + 2 < length ? chars[position + 2] : "";
    let replaceAt: number;
    if (nextChar === "") {
      replaceAt = firstPair();
      chars[replaceAt] = "्";
      chars[replaceAt + 1] = "ि";
    } else {
      replaceAt = firstInBucket(nextChar);
      chars[replaceAt] = "्";
      chars[replaceAt + 1] = nextChar;
      chars[replaceAt + 2] = "ि";
    }

    for (let i = replaceAt - 2; i <= replaceAt + 2; i++) update(i);
    searchStart = position + 2;
  }

  return chars.join("");
}

export function replaceReph(input: string): string {
  const firstBrace = input.indexOf("{");
  if (firstBrace <= 0) return input;

  const length = input.length;
  // Output is kept as A + B where B starts at the last non-matra character
  // (or is empty when the output so far is all matras).
  const prefix: string[] = [];
  let suffix: string[] = [];
  let outputLength = 0;

  const appendChar = (char: string): void => {
    const isMatra = SET_OF_MATRAS.includes(char);
    if (suffix.length === 0) {
      if (isMatra) prefix.push(char);
      else suffix.push(char);
    } else if (isMatra) {
      suffix.push(char);
    } else {
      for (const piece of suffix) prefix.push(piece);
      suffix = [char];
    }
    outputLength++;
  };

  let index = 0;
  while (index < length) {
    const brace = input.indexOf("{", index);
    if (brace === -1) {
      for (let i = index; i < length; i++) appendChar(input.charAt(i));
      break;
    }
    for (let i = index; i < brace; i++) appendChar(input.charAt(i));

    if (outputLength === 0) {
      for (let i = brace; i < length; i++) appendChar(input.charAt(i));
      break;
    }

    if (suffix.length !== 0) {
      prefix.push("र", "्");
    } else {
      const oldPrefix = prefix.slice();
      prefix.length = 0;
      prefix.push("र");
      suffix = ["्", ...oldPrefix];
    }
    outputLength += 2;
    index = brace + 1;
  }

  return prefix.join("") + suffix.join("");
}

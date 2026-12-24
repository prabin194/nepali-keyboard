import assert from "node:assert/strict";
import test from "node:test";
import {
  nepaliInput,
  NepaliInputManager,
  preetiToUnicode,
  convertToUnicode,
} from "../dist/index.mjs";

test("preetiToUnicode converts Preeti text to Unicode", () => {
  assert.equal(preetiToUnicode("k|m"), "फ्र");
});

test("convertToUnicode converts symbol strings to Unicode", () => {
  assert.equal(convertToUnicode("k|m"), "फ्र");
});

test("Preeti and symbol conversion map period to पूर्णविराम (।)", () => {
  assert.equal(preetiToUnicode("g]kfn."), "नेपाल।");
  assert.equal(convertToUnicode("g]kfn."), "नेपाल।");
});

test("nepaliInput transliterates Romanized Nepali words", () => {
  assert.equal(nepaliInput.transliterateWord("namaste"), "नमस्ते");
  assert.equal(nepaliInput.transliterateWord("ram"), "राम");
});

test("NepaliInputManager converts text string with Romanized words", () => {
  const manager = new NepaliInputManager({ enabled: true, mode: "romanized" });
  const result = manager.convertText("namaste ram");
  assert.equal(result.value, "नमस्ते राम");
});

test("NepaliInputManager emits event callbacks", () => {
  const manager = new NepaliInputManager({ enabled: true, mode: "romanized" });
  let modeChanged = "";

  manager.on("modeChange", (newMode) => {
    modeChanged = newMode;
  });

  manager.setMode("traditional");
  assert.equal(modeChanged, "traditional");
});

test("NepaliInputManager configures custom options", () => {
  const manager = new NepaliInputManager({ enabled: true, theme: "light" });
  manager.configure({ theme: "dark" });
  assert.equal(manager.isEnabled(), true);
});

function createField(value) {
  return {
    value,
    selectionStart: value.length,
    selectionEnd: value.length,
    tagName: "INPUT",
    type: "text",
    isContentEditable: false,
    readOnly: false,
    disabled: false,
    dataset: {},
    classList: { contains: (name) => name === "nepali-unicode" },
    getAttribute: () => null,
    setSelectionRange(start, end) {
      this.selectionStart = start;
      this.selectionEnd = end;
    },
    dispatchEvent() {},
  };
}

function pressKey(manager, field, key) {
  manager.handleKeyDown({
    key,
    target: field,
    ctrlKey: false,
    metaKey: false,
    altKey: false,
    shiftKey: false,
    preventDefault() {},
  });
}

test("Romanized mode types पूर्णविराम (।) with the period key", () => {
  const manager = new NepaliInputManager({ enabled: true, mode: "romanized" });
  const field = createField("namaste");

  pressKey(manager, field, ".");
  assert.equal(field.value, "नमस्ते।");
});

test("Romanized mode types a literal period with two periods", () => {
  const manager = new NepaliInputManager({ enabled: true, mode: "romanized" });
  const field = createField("namaste");

  pressKey(manager, field, ".");
  pressKey(manager, field, ".");
  assert.equal(field.value, "नमस्ते.");
});

test("Traditional mode maps = to पूर्णविराम (।) and . to र", () => {
  const manager = new NepaliInputManager({
    enabled: true,
    mode: "traditional",
    bindGlobal: false,
  });
  const field = createField("");

  pressKey(manager, field, "=");
  pressKey(manager, field, ".");
  assert.equal(field.value, "।र");
  manager.destroy();
});

test("Romanized period stays literal in decimals and URL-like tokens", () => {
  const manager = new NepaliInputManager({
    enabled: true,
    mode: "romanized",
    bindGlobal: false,
  });

  const decimal = createField("12");
  pressKey(manager, decimal, ".");
  assert.ok(decimal.value.endsWith("."));
  assert.ok(!decimal.value.includes("।"));
  pressKey(manager, decimal, "5");
  assert.equal(decimal.value, "१२.५");

  const url = createField("https://");
  pressKey(manager, url, ".");
  assert.ok(url.value.endsWith("://."));
  assert.ok(!url.value.includes("।"));

  const email = createField("a@b");
  pressKey(manager, email, ".");
  assert.ok(email.value.endsWith("."));
  assert.ok(!email.value.includes("।"));
  manager.destroy();
});

test("Romanized digits are mapped to Devanagari digits", () => {
  assert.equal(nepaliInput.transliterateWord("1"), "१");
  assert.equal(nepaliInput.transliterateWord("2082"), "२०८२");
  assert.equal(nepaliInput.convertText("ram 2082").value, "राम २०८२");

  const manager = new NepaliInputManager({ bindGlobal: false });
  manager.setCustomWords({ 7: "सात" });
  assert.equal(manager.transliterateWord("7"), "सात");
  assert.equal(manager.transliterateWord("8"), "८");
  manager.destroy();
});

test("custom words can be added, replaced, and removed", () => {
  const manager = new NepaliInputManager({ bindGlobal: false });

  manager.addCustomWords({ foo: "फू", Bar: "बार" });
  assert.deepEqual(manager.getCustomWords(), { foo: "फू", bar: "बार" });
  assert.equal(manager.transliterateWord("BAR"), "बार");
  const snapshot = manager.getCustomWords();
  snapshot.foo = "changed";
  assert.equal(
    manager.transliterateWord("foo"),
    "फू",
    "returned custom words are a copy",
  );

  manager.setCustomWords({ baz: "बाज" });
  assert.deepEqual(manager.getCustomWords(), { baz: "बाज" });
  assert.equal(
    manager.transliterateWord("foo"),
    nepaliInput.transliterateWord("foo"),
  );
  assert.equal(manager.transliterateWord("baz"), "बाज");

  manager.addCustomWords({ one: "एक", two: "दुई" });
  manager.removeCustomWords("ONE");
  manager.removeCustomWords(["two"]);
  assert.deepEqual(manager.getCustomWords(), { baz: "बाज" });
  assert.equal(
    manager.transliterateWord("one"),
    nepaliInput.transliterateWord("one"),
  );
  assert.equal(
    manager.transliterateWord("two"),
    nepaliInput.transliterateWord("two"),
  );

  manager.configure({ customWords: { Extra: "थप" } });
  assert.deepEqual(
    manager.getCustomWords(),
    { extra: "थप" },
    "configure customWords replaces earlier words",
  );
  assert.equal(manager.transliterateWord("EXTRA"), "थप");
  assert.notEqual(
    manager.transliterateWord("baz"),
    "बाज",
    "replaced custom words no longer apply",
  );
  manager.destroy();
});

test("Preeti and Unicode converters share symbol rules and post replacements", () => {
  const samples = [
    "g]kfn",
    "k|m",
    "dfgj clwsf/",
    "cg';\"rL",
    "cf}hf",
    "k|d",
    ';\\"rL',
  ];
  for (const sample of samples) {
    assert.equal(
      convertToUnicode(sample),
      preetiToUnicode(sample),
      `converters differ for ${sample}`,
    );
  }
  assert.equal(preetiToUnicode("g]kfn="), "नेपाल.");
  assert.equal(convertToUnicode("g]kfn="), "नेपाल.");
  assert.equal(convertToUnicode("g]kfn-"), "नेपाल(");
  assert.equal(convertToUnicode(""), "");
});

test("Unicode converter handles repeated and context-sensitive symbol pairs", () => {
  assert.equal(convertToUnicode("क{"), "र्क");
  assert.equal(convertToUnicode("क{क{"), "र्कर्क");
  assert.equal(convertToUnicode("कl"), "कि");
  assert.equal(convertToUnicode("कि्क"), "क्कि");
  assert.equal(convertToUnicode("'m"), "mु");
});

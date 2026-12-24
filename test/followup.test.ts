import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";
import {
  nepaliInput,
  NepaliInputManager,
  preetiToUnicode,
  convertToUnicode,
} from "../dist/index.mjs";
import { installFakeDom, FakeElement } from "./helpers/fake-dom.ts";

function keyEvent(key, target = null, extra = {}) {
  return {
    key,
    target,
    ctrlKey: false,
    metaKey: false,
    altKey: false,
    shiftKey: false,
    code: key === " " ? "Space" : "",
    keyCode: 0,
    preventDefault() {},
    ...extra,
  };
}

function typeKeys(manager, field, keys) {
  for (const key of keys) manager.handleKeyDown(keyEvent(key, field));
}

test("importing the package is lazy and only binds global listeners on first singleton use", async (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);
  env.document.currentScript = null;

  const lazyUrl = `${pathToFileURL(new URL("../dist/index.mjs", import.meta.url).pathname).href}?lazy=${Date.now()}`;
  const mod = await import(lazyUrl);
  assert.equal(
    env.document.listenerCount("keydown", true),
    0,
    "import alone installs no listeners",
  );
  assert.equal(mod.nepaliInput.transliterateWord("ram"), "राम");
  assert.equal(
    env.document.listenerCount("keydown", true),
    1,
    "first API access binds the shared global listeners",
  );
  assert.equal(env.window.NepaliInput.isEnabled(), true);
  mod.nepaliInput.destroy();
  assert.equal(env.document.listenerCount("keydown", true), 0);
});

test("classic script loading auto-initializes the global singleton", async (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);
  env.document.currentScript = { tagName: "SCRIPT" };

  const classicUrl = `${pathToFileURL(new URL("../dist/index.mjs", import.meta.url).pathname).href}?classic=${Date.now()}`;
  const mod = await import(classicUrl);
  assert.equal(
    env.document.listenerCount("keydown", true),
    1,
    "currentScript triggers immediate binding",
  );
  assert.equal(env.window.NepaliInput.isEnabled(), true);
  assert.equal(env.window.NepaliInput.isDestroyed(), false);
  mod.nepaliInput.destroy();
  assert.equal(env.document.listenerCount("keydown", true), 0);
});

test("scoped managers handle suggestion and indicator clicks without global listeners", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  assert.equal(env.document.listenerCount("mousedown", true), 0);

  const field = env.createField("k");
  manager.onFieldFocus(field);
  const suggestions = manager.getSuggestions("k");
  const popup = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-suggestion"),
  );
  assert.ok(popup && popup.style.display === "block");

  const inner = new FakeElement("SPAN");
  inner.setAttribute("data-nepali-suggestion", suggestions[1]);
  popup.appendChild(inner);
  inner.dispatchEvent({ type: "mousedown", preventDefault() {} });
  assert.equal(
    field.value,
    suggestions[1],
    "click on a suggestion child selects it",
  );

  const indicator = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-indicator"),
  );
  assert.ok(indicator);
  assert.equal(manager.getMode(), "romanized");
  indicator.dispatchEvent({ type: "mousedown", preventDefault() {} });
  assert.equal(
    manager.getMode(),
    "traditional",
    "clicking the local indicator toggles the mode",
  );

  manager.destroy();
});

test("URLs, bare domains, files and IPs keep literal periods and are not transliterated", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);
  const manager = new NepaliInputManager({ bindGlobal: false });

  const cases = [
    ["example", ".", "example."],
    ["http://example", ".", "http://example."],
    ["www", ".", "www."],
    ["server:8080", ".", "server:8080."],
    ["a_b", ".", "a_b."],
    ["1.2.3", ".", "1.2.3."],
    ["note", ".", "note."],
  ];
  for (const [initial, key, expected] of cases) {
    const field = env.createField(initial);
    manager.handleKeyDown(keyEvent(key, field));
    assert.equal(field.value, expected, `period stays literal for ${initial}`);
  }

  const domain = env.createField("example.");
  typeKeys(manager, domain, ["c", "o", "m", " "]);
  assert.equal(
    domain.value,
    "example.com ",
    "domain tokens are skipped during conversion",
  );

  const file = env.createField("report.");
  typeKeys(manager, file, ["p", "d", "f", " "]);
  assert.equal(file.value, "report.pdf ");

  const email = env.createField("user@mail.");
  typeKeys(manager, email, ["c", "o", "m", " "]);
  assert.equal(email.value, "user@mail.com ");

  const word = env.createField("namaste");
  manager.handleKeyDown(keyEvent(".", word));
  assert.equal(word.value, "नमस्ते।", "normal Nepali words still get a danda");

  manager.destroy();
});

test("stateful /g disabledRoutes regexes are tested statelessly", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);
  env.window.location.pathname = "/admin/users";

  const pattern = /\/admin/g;
  const manager = new NepaliInputManager({
    bindGlobal: false,
    disabledRoutes: [pattern],
  });
  const field = env.createField("");
  assert.equal(manager.shouldSkip(field), true);
  assert.equal(
    manager.shouldSkip(field),
    true,
    "repeated checks must not alternate",
  );
  assert.equal(manager.shouldSkip(field), true);
  assert.equal(pattern.lastIndex, 0, "caller regex state is not mutated");
  manager.destroy();
});

test("Preeti and Unicode converters share post-processing and handle long inputs", () => {
  const samples = [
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
  for (const sample of samples) {
    assert.equal(
      preetiToUnicode(sample),
      convertToUnicode(sample),
      `parity for ${sample}`,
    );
  }

  const long = Array(30000).fill("g]kfn").join(" ");
  const expected = Array(30000).fill("नेपाल").join(" ");
  assert.equal(
    preetiToUnicode(long),
    expected,
    "single-pass Preeti conversion is safe on large inputs",
  );
  assert.equal(convertToUnicode(long), expected);
});

test("cached indicator/suggestion UI restyles on theme changes and follows OS auto theme", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false, theme: "auto" });
  assert.equal(
    env.window._media.size,
    1,
    "auto theme registers one OS theme query",
  );
  const media = env.window.matchMedia("(prefers-color-scheme: dark)");
  assert.equal(media.listenerCount("change"), 1);

  const field = env.createField("k");
  manager.onFieldFocus(field);
  manager.updateSuggestion(field);
  const indicator = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-indicator"),
  );
  const popup = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-suggestion"),
  );
  assert.ok(indicator && popup);
  assert.ok(indicator.style.cssText.includes("#34495e"));
  assert.ok(popup.style.cssText.includes("background:#fff"));

  media.matches = true;
  media.dispatchEvent({ type: "change" });
  assert.ok(
    indicator.style.cssText.includes("#0f172a"),
    "cached indicator restyles for dark mode",
  );
  assert.ok(
    popup.style.cssText.includes("background:#1e293b"),
    "cached suggestion popup restyles for dark mode",
  );

  manager.configure({ theme: "light" });
  assert.equal(
    media.listenerCount("change"),
    0,
    "leaving auto removes the OS listener",
  );
  assert.ok(indicator.style.cssText.includes("#34495e"));
  assert.ok(popup.style.cssText.includes("background:#fff"));

  manager.configure({ theme: "auto" });
  assert.equal(
    media.listenerCount("change"),
    1,
    "re-entering auto re-adds the OS listener",
  );
  manager.destroy();
  assert.equal(
    media.listenerCount("change"),
    0,
    "destroy removes the OS listener",
  );
});

test("suggestion popup supports keyboard navigation, ARIA state, Enter and Escape", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("k");
  manager.onFieldFocus(field);
  const suggestions = manager.getSuggestions("k");
  assert.ok(suggestions.length >= 2);

  const popup = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-suggestion"),
  );
  assert.ok(popup);
  assert.equal(popup.getAttribute("role"), "listbox");
  const activeId = popup.getAttribute("aria-activedescendant");
  assert.match(activeId, /-0$/);
  const idPrefix = activeId.replace(/-0$/, "");
  assert.ok(popup.innerHTML.includes('role="option"'));
  assert.ok(popup.innerHTML.includes('aria-selected="true"'));
  assert.ok(popup.innerHTML.includes('aria-selected="false"'));

  assert.equal(manager.handleKeyDown(keyEvent("ArrowDown", field)), true);
  assert.equal(popup.getAttribute("aria-activedescendant"), `${idPrefix}-1`);
  const firstSelected = popup.innerHTML.indexOf(
    'aria-selected="true" data-nepali-suggestion="',
  );
  assert.ok(
    popup.innerHTML.includes(
      `aria-selected="true" data-nepali-suggestion="${suggestions[1]}"`,
    ),
  );
  assert.ok(firstSelected > 0);

  assert.equal(manager.handleKeyDown(keyEvent("Enter", field)), true);
  assert.equal(
    field.value,
    suggestions[1],
    "Enter accepts the active suggestion",
  );
  assert.equal(popup.style.display, "none");

  field.value = "k";
  field.setSelectionRange(1, 1);
  manager.updateSuggestion(field);
  assert.equal(popup.style.display, "block");
  assert.equal(manager.handleKeyDown(keyEvent("Escape", field)), true);
  assert.equal(popup.style.display, "none");

  manager.destroy();
});

test("blur timer is cleared on destroy and methods are safe after destroy", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const originalSetTimeout = globalThis.setTimeout;
  const originalClearTimeout = globalThis.clearTimeout;
  let timerId = 0;
  let cleared = null;
  globalThis.setTimeout = (fn, ms) => {
    timerId += 1;
    void fn;
    void ms;
    return timerId;
  };
  globalThis.clearTimeout = (id) => {
    cleared = id;
  };
  try {
    const manager = new NepaliInputManager({ bindGlobal: false });
    const field = env.createField("k");
    manager.onFieldBlur(field);
    assert.equal(timerId, 1);
    manager.destroy();
    assert.equal(cleared, 1, "destroy clears the pending blur hide timer");
  } finally {
    globalThis.setTimeout = originalSetTimeout;
    globalThis.clearTimeout = originalClearTimeout;
  }

  const manager = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("k");
  manager.destroy();
  assert.equal(manager.isDestroyed(), true);
  assert.equal(manager.handleKeyDown(keyEvent("a", field)), false);
  assert.equal(manager.acceptSuggestion("के"), false);
  assert.doesNotThrow(() => {
    manager.configure({
      enabled: false,
      mode: "traditional",
      theme: "dark",
      customWords: { a: "अ" },
    });
    manager.enable();
    manager.disable();
    manager.toggle();
    manager.setMode("traditional");
    manager.toggleMode();
    manager.addCustomWords({ b: "ब" });
    manager.setCustomWords({ c: "च" });
    manager.removeCustomWords("c");
    manager.on("toggle", () => {});
    manager.off("toggle", () => {});
    manager.updateSuggestion(field);
    manager.handleSelectionChange();
    manager.updateUI(field);
    manager.refreshUI();
    manager.onFieldFocus(field);
    manager.onFieldBlur(field);
    manager.initField(field);
    manager.initAll(env.document);
    manager.detachField(field);
    manager.destroy();
  });
  assert.equal(field.value, "k");
  assert.equal(field.listenerCount("keydown", true), 0);
});

test("suggestions and field titles refresh after input, selection, toggle and mode changes", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("k");
  manager.attachField(field);
  field.setAttribute("title", "original");
  manager.initField(field);
  assert.ok(field.title.includes("Romanized ON"));

  field.dispatchEvent({ type: "focus" });
  const popup = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-suggestion"),
  );
  assert.ok(popup && popup.style.display === "block");
  assert.ok(popup.innerHTML.includes("<b>k</b>"));

  field.value = "ka";
  field.setSelectionRange(2, 2);
  field.dispatchEvent({ type: "keyup" });
  assert.ok(
    popup.innerHTML.includes("<b>ka</b>"),
    "selection/keyup refreshes suggestions",
  );
  assert.ok(popup.innerHTML.includes(manager.getSuggestions("ka")[0]));

  manager.setMode("traditional");
  assert.ok(
    field.title.includes("Traditional ON"),
    "mode change refreshes initialized field titles",
  );
  manager.disable();
  assert.ok(
    field.title.includes("Nepali Unicode OFF"),
    "enable/disable refreshes initialized field titles",
  );
  manager.enable();
  assert.ok(field.title.includes("Traditional ON"));
  manager.configure({ enabled: false, mode: "romanized" });
  assert.ok(field.title.includes("Nepali Unicode OFF"));

  manager.destroy();
});

test("competing global managers only let the eligible owner handle a field", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  env.window.location.pathname = "/blocked-for-first";
  const scopedToExplicit = new NepaliInputManager({
    bindGlobal: true,
    disabledRoutes: ["/blocked-for-first"],
  });
  const broad = new NepaliInputManager({ bindGlobal: true });
  t.after(() => {
    scopedToExplicit.destroy();
    broad.destroy();
  });
  const field = env.createField("", { className: "nepali-unicode" });

  // Focus claims ownership for the first manager that does not skip the field.
  env.document.dispatchEvent({ type: "focus", target: field });
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent("r", field),
  });
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent("a", field),
  });
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent("m", field),
  });
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent(" ", field),
  });
  assert.equal(
    field.value,
    "राम ",
    "broad manager owns fields the explicit-only manager skips",
  );

  scopedToExplicit.destroy();
  assert.equal(
    env.document.listenerCount("keydown", true),
    1,
    "remaining manager keeps listeners alive",
  );
  env.document.dispatchEvent({ type: "blur", target: field });
  env.document.dispatchEvent({ type: "focus", target: field });
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent("s", field),
  });
  assert.equal(
    field.value,
    "राम s",
    "remaining global manager still handles the field",
  );
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent(" ", field),
  });
  assert.equal(field.value, "राम स ");
  broad.destroy();
  assert.equal(env.document.listenerCount("keydown", true), 0);
});

test("attaching the same field to two local managers unmarks cleanly", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const first = new NepaliInputManager({ bindGlobal: false });
  const second = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("k");
  t.after(() => {
    first.destroy();
    second.destroy();
  });

  const detachFirst = first.attachField(field);
  const detachSecond = second.attachField(field);
  assert.equal(field.listenerCount("keydown", true), 2);

  detachFirst();
  assert.equal(
    field.listenerCount("keydown", true),
    1,
    "second manager keeps its listeners",
  );

  const global = new NepaliInputManager({ bindGlobal: true });
  t.after(() => global.destroy());
  env.document.dispatchEvent({ type: "focus", target: field });
  const before = field.value;
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent("a", field),
  });
  assert.equal(
    field.value,
    before,
    "field remains locally managed while the second attachment exists",
  );

  detachSecond();
  assert.equal(field.listenerCount("keydown", true), 0);
  env.document.dispatchEvent({
    type: "keydown",
    target: field,
    ...keyEvent("a", field),
  });
  assert.equal(field.value, `${before}a`, "unmarking restores global handling");

  second.destroy();
  first.destroy();
  global.destroy();
  assert.equal(field.listenerCount("keydown", true), 0);
});

test("package docs stay version-synced and website docs hold the full keyboard API", async () => {
  const { readFile } = await import("node:fs/promises");
  const pkg = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  const landing = await readFile(
    new URL("../docs/index.html", import.meta.url),
    "utf8",
  );
  const docs = await readFile(
    new URL("../docs/docs.html", import.meta.url),
    "utf8",
  );
  const readme = await readFile(
    new URL("../ReadMe.md", import.meta.url),
    "utf8",
  );

  assert.ok(
    landing.includes(`<span class="version-tag">v${pkg.version}</span>`),
  );
  assert.ok(landing.includes(`<span>nepali-keyboard v${pkg.version}</span>`));
  assert.ok(
    docs.includes(
      `<p class="docs-crumb"><span>Docs</span> / v${pkg.version}</p>`,
    ),
  );
  assert.ok(readme.includes("docs.html#docs-keymap"));
  assert.ok(docs.includes('id="docs-keymap"'));
  assert.ok(
    readme.includes("nepaliInputManager") ||
      readme.includes("NepaliInputManager"),
  );
  assert.ok(readme.includes("bindGlobal"));
  assert.ok(readme.includes("customWords"));
  assert.ok(readme.includes("modeChange"));
  assert.ok(docs.includes("transliterate"));
  assert.ok(readme.includes("toggle"));
});

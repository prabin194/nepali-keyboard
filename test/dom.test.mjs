import assert from "node:assert/strict";
import test from "node:test";
import { NepaliInputManager } from "../dist/index.mjs";
import { installFakeDom } from "./helpers/fake-dom.mjs";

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

test("global listeners are shared and removed when the last manager is destroyed", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const first = new NepaliInputManager({ bindGlobal: true });
  assert.equal(env.document.listenerCount("keydown", true), 1);
  assert.equal(env.document.listenerCount("mousedown", true), 1);
  assert.equal(env.window.listenerCount("resize"), 1);
  assert.equal(env.observers.length, 1);
  assert.equal(env.observers[0].observed, true);

  const second = new NepaliInputManager({ bindGlobal: true });
  assert.equal(
    env.document.listenerCount("keydown", true),
    1,
    "second manager reuses existing listeners",
  );
  assert.equal(env.observers.length, 1);

  first.destroy();
  assert.equal(env.document.listenerCount("keydown", true), 1);
  assert.equal(env.observers[0].disconnected, false);

  second.destroy();
  assert.equal(env.document.listenerCount("keydown", true), 0);
  assert.equal(env.document.listenerCount("mousedown", true), 0);
  assert.equal(env.window.listenerCount("resize"), 0);
  assert.equal(env.window.listenerCount("scroll", true), 0);
  assert.equal(env.observers[0].disconnected, true);

  // destroy is idempotent
  second.destroy();
  assert.equal(env.document.listenerCount("keydown", true), 0);
});

test("attachField/detachField manage local listeners without duplicates", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("");

  assert.equal(field.listenerCount("keydown", true), 0);
  const detachFirst = manager.attachField(field);
  const detachSecond = manager.attachField(field);
  assert.equal(
    detachFirst,
    detachSecond,
    "attaching the same field twice returns the existing cleanup",
  );
  assert.equal(field.listenerCount("keydown", true), 1);
  assert.equal(field.listenerCount("input", true), 1);
  assert.equal(field.dataset.nepaliInputReady, "1");

  detachFirst();
  assert.equal(field.listenerCount("keydown", true), 0);
  assert.equal(field.listenerCount("input", true), 0);

  manager.attachField(field);
  manager.destroy();
  assert.equal(field.listenerCount("keydown", true), 0);
  assert.equal(field.listenerCount("input", true), 0);
});

test("suggestion UI renders every suggestion and accepts a clicked suggestion", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({
    bindGlobal: false,
    theme: "dark",
    suggestionClass: "custom-suggestion",
  });
  const field = env.createField("k");
  manager.onFieldFocus(field);
  manager.updateSuggestion(field);

  const suggestions = manager.getSuggestions("k");
  assert.ok(
    suggestions.length >= 2,
    `expected multiple suggestions, got ${JSON.stringify(suggestions)}`,
  );

  const popup = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-suggestion"),
  );
  assert.ok(popup, "suggestion popup should be in the document");
  assert.ok(popup.className.includes("custom-suggestion"));
  assert.equal(popup.style.display, "block");
  for (const suggestion of suggestions) {
    assert.ok(
      popup.innerHTML.includes(`data-nepali-suggestion="${suggestion}"`),
      `missing button for ${suggestion}`,
    );
  }

  assert.equal(manager.acceptSuggestion(suggestions[1]), true);
  assert.equal(field.value, suggestions[1]);
  assert.ok(field.dispatchedEvents.includes("input"));
  assert.ok(field.dispatchedEvents.includes("change"));

  manager.destroy();
  assert.equal(
    env.document.body.children.some((node) =>
      node.className.includes("nepali-input-suggestion"),
    ),
    false,
  );
});

test("global mousedown handler accepts the suggestion button that was clicked", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: true });
  const field = env.createField("k");
  manager.updateSuggestion(field);

  const suggestions = manager.getSuggestions("k");
  assert.ok(suggestions.length >= 2);

  const clickedButton = {
    className: "",
    getAttribute: (name) =>
      name === "data-nepali-suggestion" ? suggestions[1] : null,
  };
  env.document.dispatchEvent({
    type: "mousedown",
    target: clickedButton,
    preventDefault() {},
  });

  assert.equal(field.value, suggestions[1]);
  manager.destroy();
});

test("disabled routes, english fields, blocked types and autoEnable are honored", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  env.window.location.pathname = "/admin/users";
  const routed = new NepaliInputManager({
    bindGlobal: false,
    disabledRoutes: ["/admin"],
  });
  const routedField = env.createField("");
  assert.equal(routed.shouldSkip(routedField), true);
  routed.handleKeyDown(keyEvent("a", routedField));
  assert.equal(routedField.value, "");
  routed.destroy();

  env.window.location.pathname = "/";
  const manager = new NepaliInputManager({
    bindGlobal: false,
    autoEnable: false,
  });
  assert.equal(
    manager.shouldSkip(env.createField("", { className: "" })),
    true,
  );
  assert.equal(
    manager.shouldSkip(env.createField("", { className: "nepali-unicode" })),
    false,
  );
  assert.equal(
    manager.shouldSkip(
      env.createField("", { className: "nepali-unicode english-input" }),
    ),
    true,
  );
  assert.equal(
    manager.shouldSkip(
      env.createField("", { className: "nepali-unicode", type: "number" }),
    ),
    true,
  );
  assert.equal(
    manager.shouldSkip(
      env.createField("", { className: "nepali-unicode", readOnly: true }),
    ),
    true,
  );
  assert.equal(
    manager.shouldSkip(
      env.createField("", { className: "nepali-unicode", disabled: true }),
    ),
    true,
  );
  manager.destroy();

  const auto = new NepaliInputManager({ bindGlobal: false, autoEnable: true });
  const nepaliContext = env.createField("", {
    className: "field",
    placeholder: "नाम",
  });
  assert.equal(auto.shouldSkip(nepaliContext), false);
  assert.ok(nepaliContext.classList.contains("nepali-unicode"));
  assert.equal(nepaliContext.dataset.nepaliInputAuto, "1");
  auto.destroy();
});

test("Romanized non-letter keys convert only the current word and emit input/change", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("");
  const convertedValues = [];
  const originalConvertText = manager.convertText.bind(manager);
  manager.convertText = (value, ...rest) => {
    convertedValues.push(value);
    return originalConvertText(value, ...rest);
  };

  for (const key of ["r", "a", "m"])
    manager.handleKeyDown(keyEvent(key, field));
  assert.equal(field.value, "ram");
  assert.deepEqual(
    convertedValues,
    [],
    "letters do not trigger conversion while typing",
  );

  manager.handleKeyDown(keyEvent(" ", field));
  assert.equal(field.value, "राम ");
  assert.deepEqual(
    convertedValues,
    ["ram"],
    "only the current word is converted",
  );
  assert.ok(field.dispatchedEvents.includes("input"));
  assert.ok(field.dispatchedEvents.includes("change"));

  manager.destroy();
});

test("applyValue uses the prototype value setter for React controlled inputs", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("namaste");
  let ownSetterCalls = 0;
  Object.defineProperty(field, "value", {
    configurable: true,
    get() {
      return this._value;
    },
    set(next) {
      ownSetterCalls++;
      this._value = String(next);
    },
  });

  manager.convertElement(field, true);
  assert.equal(field.value, "नमस्ते");
  assert.equal(field._value, "नमस्ते");
  assert.equal(
    ownSetterCalls,
    0,
    "value should be set through the native prototype setter",
  );
  assert.ok(field.dispatchedEvents.includes("input"));
  assert.ok(field.dispatchedEvents.includes("change"));

  manager.destroy();
});

test("convertElement skips fields with no ASCII word characters", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  const field = env.createField("नमस्ते");
  manager.convertElement(field, true);
  assert.equal(field.value, "नमस्ते");
  assert.deepEqual(field.dispatchedEvents, []);

  manager.destroy();
});

test("destroy clears event subscriptions and is safe before field initialization", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({ bindGlobal: false });
  let modeChanges = 0;
  manager.on("modeChange", () => {
    modeChanges++;
  });
  manager.setMode("traditional");
  assert.equal(modeChanges, 1);

  manager.destroy();
  manager.setMode("romanized");
  assert.equal(modeChanges, 1);

  const field = env.createField("");
  manager.handleKeyDown(keyEvent("a", field));
  assert.equal(field.value, "");
  assert.equal(manager.attachField(field)(), undefined);
  assert.equal(field.listenerCount("keydown", true), 0);
});

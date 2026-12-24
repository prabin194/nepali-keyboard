import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { pathToFileURL } from "node:url";
import { registerHooks } from "node:module";
import { installFakeDom } from "./helpers/fake-dom.mjs";
import { renderHook } from "./helpers/mock-react.mjs";

if (typeof registerHooks !== "function") {
  throw new Error(
    "React hook tests require Node.js with module.registerHooks (Node >= 22.15)",
  );
}

const mockReactUrl = pathToFileURL(
  path.resolve("test/helpers/mock-react.mjs"),
).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "react") return { url: mockReactUrl, shortCircuit: true };
    return nextResolve(specifier, context);
  },
});
const { useNepaliInput } = await import("../dist/react/index.mjs");
const { NepaliInputManager } = await import("../dist/index.mjs");

test("useNepaliInput applies options, attaches the ref, and cleans up on unmount", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const hook = renderHook(() =>
    useNepaliInput({
      enabled: true,
      mode: "traditional",
      autoEnable: false,
      theme: "dark",
      indicatorClass: "custom-indicator",
      suggestionClass: "custom-suggestion",
      customWords: { foo: "बार" },
    }),
  );

  const { manager, ref } = hook.current;
  assert.equal(manager.isEnabled(), true);
  assert.equal(manager.getMode(), "traditional");
  assert.equal(manager.transliterateWord("foo"), "बार");
  assert.deepEqual(manager.getCustomWords(), { foo: "बार" });

  const firstField = env.createField("", { className: "nepali-unicode" });
  ref(firstField);
  assert.equal(firstField.listenerCount("keydown", true), 1);

  manager.updateUI(firstField);
  const indicator = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-indicator"),
  );
  assert.ok(indicator);
  assert.ok(indicator.className.includes("custom-indicator"));
  assert.ok(
    indicator.style.cssText.includes("#0f172a"),
    "dark theme styling is applied",
  );
  assert.ok(indicator.textContent.includes("Traditional"));

  const secondField = env.createField("", { className: "nepali-unicode" });
  ref(secondField);
  assert.equal(
    firstField.listenerCount("keydown", true),
    0,
    "previous ref node is detached",
  );
  assert.equal(secondField.listenerCount("keydown", true), 1);

  ref(null);
  assert.equal(secondField.listenerCount("keydown", true), 0);

  ref(secondField);
  assert.equal(secondField.listenerCount("keydown", true), 1);

  hook.unmount();
  assert.equal(secondField.listenerCount("keydown", true), 0);

  const afterDestroy = manager.attachField(secondField);
  assert.equal(
    secondField.listenerCount("keydown", true),
    0,
    "destroyed manager cannot attach fields",
  );
  afterDestroy();
});

test("useNepaliInput reacts to toggle/mode changes and keeps state per hook", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const first = renderHook(() =>
    useNepaliInput({ enabled: true, mode: "romanized" }),
  );
  const second = renderHook(() =>
    useNepaliInput({ enabled: true, mode: "romanized" }),
  );
  assert.notEqual(
    first.current.manager,
    second.current.manager,
    "hooks must not share manager state",
  );

  second.current.setMode("traditional");
  assert.equal(second.current.manager.getMode(), "traditional");
  assert.equal(first.current.manager.getMode(), "romanized");
  second.rerender();
  assert.equal(second.current.mode, "traditional");
  assert.equal(first.current.mode, "romanized");

  first.current.toggle();
  assert.equal(first.current.manager.isEnabled(), false);
  assert.equal(second.current.manager.isEnabled(), true);
  first.rerender();
  assert.equal(first.current.enabled, false);
  assert.equal(second.current.enabled, true);

  first.unmount();
  second.unmount();
});

test("useNepaliInput updates changed options on rerender", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  let currentOptions = {
    enabled: true,
    mode: "romanized",
    autoEnable: false,
    customWords: { one: "एक" },
  };
  const hook = renderHook(() => useNepaliInput(currentOptions));
  const manager = hook.current.manager;
  assert.equal(manager.transliterateWord("one"), "एक");

  currentOptions = {
    enabled: false,
    mode: "traditional",
    autoEnable: false,
    customWords: { two: "दुई" },
  };
  hook.rerender();

  assert.equal(manager.isEnabled(), false, "enabled option is re-applied");
  assert.equal(manager.getMode(), "traditional", "mode option is re-applied");
  assert.deepEqual(
    manager.getCustomWords(),
    { two: "दुई" },
    "customWords replace previous definitions",
  );
  assert.equal(manager.transliterateWord("one"), "ओने");
  assert.equal(manager.transliterateWord("two"), "दुई");

  hook.unmount();
});

test("useNepaliInput is StrictMode-safe and replaces the manager after the simulated remount", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const options = {
    enabled: true,
    mode: "traditional",
    customWords: { Mixed: "मिश्रित" },
  };
  const hook = renderHook(() => useNepaliInput(options), { strictMode: true });

  const manager = hook.current.manager;
  assert.equal(
    manager.isDestroyed(),
    false,
    "the replacement manager stays alive after StrictMode remount",
  );
  assert.equal(manager.getMode(), "traditional");
  assert.deepEqual(manager.getCustomWords(), { mixed: "मिश्रित" });

  const field = env.createField("", { className: "nepali-unicode" });
  hook.current.ref(field);
  assert.equal(field.listenerCount("keydown", true), 1);

  hook.current.toggle();
  hook.rerender();
  assert.equal(hook.current.enabled, false);

  hook.unmount();
  assert.equal(field.listenerCount("keydown", true), 0);
  assert.equal(manager.isDestroyed(), true);
});

test("useNepaliInput removes options that are no longer passed and resets defaults", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  let options = {
    enabled: false,
    mode: "traditional",
    autoEnable: false,
    theme: "dark",
    indicatorClass: "custom-indicator",
    suggestionClass: "custom-suggestion",
    customWords: { one: "एक" },
  };
  const hook = renderHook(() => useNepaliInput(options));
  const manager = hook.current.manager;
  const field = env.createField("", { className: "nepali-unicode" });
  hook.current.ref(field);
  manager.updateUI(field);

  options = {};
  hook.rerender();

  assert.equal(manager.isEnabled(), true, "enabled resets to true");
  assert.equal(
    manager.getMode(),
    "romanized",
    "mode resets to the stored/default mode",
  );
  assert.deepEqual(
    manager.getCustomWords(),
    {},
    "customWords are cleared when removed",
  );
  assert.equal(manager.transliterateWord("one"), "ओने");
  manager.updateUI(field);
  const indicator = env.document.body.children.find((node) =>
    node.className.includes("nepali-input-indicator"),
  );
  assert.ok(indicator);
  assert.equal(indicator.className.includes("custom-indicator"), false);
  assert.ok(
    indicator.style.cssText.includes("#34495e"),
    "theme resets to auto (light when OS is light)",
  );

  hook.unmount();
});

test("configure emits toggle and modeChange only when values change", (t) => {
  const env = installFakeDom();
  t.after(env.cleanup);

  const manager = new NepaliInputManager({
    bindGlobal: false,
    enabled: true,
    mode: "romanized",
  });
  const events = [];
  manager.on("toggle", (value) => events.push(["toggle", value]));
  manager.on("modeChange", (value) => events.push(["modeChange", value]));

  manager.configure({ enabled: false, mode: "traditional" });
  assert.deepEqual(events, [
    ["modeChange", "traditional"],
    ["toggle", false],
  ]);

  events.length = 0;
  manager.configure({ enabled: false, mode: "traditional" });
  assert.deepEqual(events, [], "unchanged configure values do not re-emit");

  manager.configure({ enabled: true, mode: "romanized" });
  assert.deepEqual(events, [
    ["modeChange", "romanized"],
    ["toggle", true],
  ]);
  manager.destroy();
});

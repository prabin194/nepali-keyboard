// Minimal browser-like environment for Node tests (no jsdom dependency).

class FakeClassList {
  constructor(el) {
    this.el = el;
  }

  _set() {
    return new Set(
      String(this.el.className || "")
        .split(/\s+/)
        .filter(Boolean),
    );
  }

  contains(name) {
    return this._set().has(name);
  }

  add(...names) {
    const set = this._set();
    for (const name of names) set.add(name);
    this.el.className = Array.from(set).join(" ");
  }

  remove(...names) {
    const set = this._set();
    for (const name of names) set.delete(name);
    this.el.className = Array.from(set).join(" ");
  }
}

export class FakeEventTarget {
  constructor() {
    this._listeners = new Map();
  }

  addEventListener(type, listener, options) {
    const capture =
      typeof options === "boolean"
        ? options
        : Boolean(options && options.capture);
    const entries = this._listeners.get(type) || [];
    entries.push({ listener, capture });
    this._listeners.set(type, entries);
  }

  removeEventListener(type, listener, options) {
    const capture =
      typeof options === "boolean"
        ? options
        : Boolean(options && options.capture);
    const entries = this._listeners.get(type);
    if (!entries) return;
    const next = entries.filter(
      (entry) => entry.listener !== listener || entry.capture !== capture,
    );
    if (next.length) this._listeners.set(type, next);
    else this._listeners.delete(type);
  }

  dispatchEvent(event) {
    try {
      if (event.target == null)
        Object.defineProperty(event, "target", {
          value: this,
          configurable: true,
        });
      if (event.currentTarget == null)
        Object.defineProperty(event, "currentTarget", {
          value: this,
          configurable: true,
        });
    } catch {}
    const entries = (this._listeners.get(event.type) || []).slice();
    for (const { listener } of entries) listener.call(this, event);
    return true;
  }

  listenerCount(type, capture) {
    const entries = this._listeners.get(type) || [];
    if (capture === undefined) return entries.length;
    return entries.filter((entry) => entry.capture === capture).length;
  }
}

export class FakeElement extends FakeEventTarget {
  constructor(tagName = "DIV") {
    super();
    this.tagName = String(tagName).toUpperCase();
    this._className = "";
    this.classList = new FakeClassList(this);
    this.style = {};
    this.dataset = {};
    this.attributes = new Map();
    this.children = [];
    this.parentElement = null;
    this.textContent = "";
    this.innerHTML = "";
    this.title = "";
  }

  get className() {
    return this._className;
  }

  set className(value) {
    this._className = String(value ?? "");
  }

  setAttribute(name, value) {
    const key = String(name).toLowerCase();
    this.attributes.set(key, String(value));
    if (key === "class") this.className = value;
    if (key === "title") this.title = String(value);
  }

  getAttribute(name) {
    const key = String(name).toLowerCase();
    if (key === "class") return this.className || null;
    return this.attributes.has(key) ? this.attributes.get(key) : null;
  }

  removeAttribute(name) {
    this.attributes.delete(String(name).toLowerCase());
  }

  appendChild(child) {
    if (child.parentElement) child.remove();
    child.parentElement = this;
    this.children.push(child);
    return child;
  }

  removeChild(child) {
    const index = this.children.indexOf(child);
    if (index !== -1) this.children.splice(index, 1);
    child.parentElement = null;
  }

  remove() {
    if (this.parentElement) this.parentElement.removeChild(this);
  }

  getBoundingClientRect() {
    return {
      left: 10,
      top: 20,
      right: 110,
      bottom: 44,
      width: 100,
      height: 24,
    };
  }

  matches(selector) {
    return String(selector)
      .split(",")
      .some((part) => {
        const trimmed = part.trim();
        if (!trimmed) return false;
        if (trimmed.startsWith("."))
          return this.classList.contains(trimmed.slice(1));
        if (trimmed.startsWith("[")) {
          const match = /^\[([^=\]]+)(?:="?([^"\]]*)"?)?\]$/.exec(trimmed);
          if (!match) return false;
          const value = this.getAttribute(match[1]);
          return match[2] === undefined ? value !== null : value === match[2];
        }
        return this.tagName.toLowerCase() === trimmed.toLowerCase();
      });
  }

  closest(selector) {
    let node = this;
    while (node) {
      if (typeof node.matches === "function" && node.matches(selector))
        return node;
      node = node.parentElement;
    }
    return null;
  }

  dispatchEvent(event) {
    if (this.parentElement) {
      try {
        if (event.target == null)
          Object.defineProperty(event, "target", {
            value: this,
            configurable: true,
          });
      } catch {}
      const result = super.dispatchEvent(event);
      this.parentElement.dispatchEvent(event);
      return result;
    }
    return super.dispatchEvent(event);
  }

  querySelectorAll(selector) {
    const wantsInputs =
      selector.includes("input") || selector.includes("textarea");
    if (!wantsInputs) return [];
    const found = [];
    const visit = (node) => {
      for (const child of node.children) {
        if (child.tagName === "INPUT" || child.tagName === "TEXTAREA")
          found.push(child);
        visit(child);
      }
    };
    visit(this);
    return found;
  }
}

export class FakeInput extends FakeElement {
  constructor(value = "", tagName = "INPUT") {
    super(tagName);
    this._value = String(value);
    this.selectionStart = this._value.length;
    this.selectionEnd = this._value.length;
    this.type = "text";
    this.isContentEditable = false;
    this.readOnly = false;
    this.disabled = false;
    this.focused = false;
    this.dispatchedEvents = [];
  }

  get value() {
    return this._value;
  }

  set value(next) {
    this._value = String(next);
  }

  setSelectionRange(start, end) {
    this.selectionStart = start;
    this.selectionEnd = end;
  }

  focus() {
    this.focused = true;
  }

  dispatchEvent(event) {
    this.dispatchedEvents.push(event.type);
    return super.dispatchEvent(event);
  }
}

export class FakeTextArea extends FakeInput {
  constructor(value = "") {
    super(value, "TEXTAREA");
  }
}

class FakeDocument extends FakeEventTarget {
  constructor() {
    super();
    this.readyState = "complete";
    this.documentElement = new FakeElement("HTML");
    this.body = new FakeElement("BODY");
    this.documentElement.appendChild(this.body);
    this._fields = [];
    this._observers = [];
  }

  createElement(tagName) {
    return new FakeElement(tagName);
  }

  querySelectorAll(selector) {
    if (selector.includes("input") || selector.includes("textarea"))
      return this._fields.slice();
    return [];
  }

  getElementById() {
    return null;
  }
}

class FakeMediaQueryList extends FakeEventTarget {
  constructor(media) {
    super();
    this.media = media;
    this.matches = false;
  }

  addListener(listener) {
    this.addEventListener("change", listener);
  }

  removeListener(listener) {
    this.removeEventListener("change", listener);
  }
}

class FakeWindow extends FakeEventTarget {
  constructor() {
    super();
    this.pageXOffset = 0;
    this.pageYOffset = 0;
    this.location = { pathname: "/" };
    this._storage = new Map();
    this._media = new Map();
    this.localStorage = {
      getItem: (key) =>
        this._storage.has(key) ? this._storage.get(key) : null,
      setItem: (key, value) => {
        this._storage.set(key, String(value));
      },
      removeItem: (key) => {
        this._storage.delete(key);
      },
    };
  }

  matchMedia(query) {
    if (!this._media.has(query))
      this._media.set(query, new FakeMediaQueryList(query));
    return this._media.get(query);
  }
}

export function installFakeDom() {
  const document = new FakeDocument();
  const window = new FakeWindow();
  const observers = [];

  class FakeMutationObserver {
    constructor() {
      this.disconnected = false;
      this.observed = false;
      observers.push(this);
    }

    observe() {
      this.observed = true;
    }

    disconnect() {
      this.disconnected = true;
    }
  }

  const globals = {
    document,
    window,
    Element: FakeElement,
    HTMLInputElement: FakeInput,
    HTMLTextAreaElement: FakeTextArea,
    MutationObserver: FakeMutationObserver,
  };
  const previous = {};
  for (const [key, value] of Object.entries(globals)) {
    previous[key] = globalThis[key];
    globalThis[key] = value;
  }

  const createField = (value = "", options = {}) => {
    const field =
      options.tagName === "TEXTAREA"
        ? new FakeTextArea(value)
        : new FakeInput(value, "INPUT");
    field.className =
      options.className === undefined ? "nepali-unicode" : options.className;
    if (options.type) {
      field.type = options.type;
      field.setAttribute("type", options.type);
    }
    if (options.name) field.setAttribute("name", options.name);
    if (options.id) field.setAttribute("id", options.id);
    if (options.placeholder)
      field.setAttribute("placeholder", options.placeholder);
    for (const [key, val] of Object.entries(options.dataset || {}))
      field.dataset[key] = val;
    if (options.readOnly) field.readOnly = true;
    if (options.disabled) field.disabled = true;
    if (options.parent) options.parent.appendChild(field);
    document._fields.push(field);
    return field;
  };

  const cleanup = () => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  };

  return { document, window, observers, createField, cleanup };
}

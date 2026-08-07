"use strict";
var NepaliKeyboard = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    NepaliInputManager: () => NepaliInputManager,
    convertToUnicode: () => unicode_default,
    default: () => index_default,
    nepaliInput: () => nepaliInput,
    preetiToUnicode: () => preeti_default
  });

  // src/dom/detector.ts
  var DEVANAGARI_RE = /[\u0900-\u097F]/;
  var CONTEXT_TAGS = /* @__PURE__ */ new Set(["LABEL", "P", "TD", "TH", "TR", "LI"]);
  var SKIP_PARTS = [
    "id",
    "no",
    "num",
    "number",
    "date",
    "dob",
    "ad",
    "bs",
    "year",
    "month",
    "day",
    "ward",
    "phone",
    "mobile",
    "contact",
    "email",
    "fax",
    "amount",
    "rate",
    "qty",
    "total",
    "price",
    "citizen",
    "citizenship",
    "passport",
    "nid",
    "kitta",
    "seat",
    "code",
    "ip",
    "username",
    "password",
    "token",
    "key",
    "lat",
    "lng"
  ];
  function isDisabledRoute(disabledRoutes = []) {
    if (typeof window === "undefined" || !window.location) return false;
    const pathname = window.location.pathname || "";
    return disabledRoutes.some((pattern) => typeof pattern === "string" ? pathname.includes(pattern) : pattern.test(pathname));
  }
  function hasClass(el, className) {
    return !!el?.classList?.contains(className);
  }
  function getFieldName(el) {
    return (el.getAttribute("name") || el.getAttribute("id") || "").toLowerCase();
  }
  function isExplicitNepaliField(el) {
    return hasClass(el, "nepali-unicode") && el.dataset.nepaliInputAuto !== "1";
  }
  function isExplicitEnglishOnlyField(el) {
    return hasClass(el, "english-input") || hasClass(el, "english-form") || hasClass(el, "unemployment-english-only");
  }
  function isInsideEnglishContext(el) {
    if (/(^|[_-])english($|[_-])|_en$|(^|[_-])en($|[_-])/.test(getFieldName(el))) {
      return true;
    }
    let node = el;
    while (node && node !== document.documentElement) {
      if (isExplicitEnglishOnlyField(node) || hasClass(node, "eng")) {
        return true;
      }
      node = node.parentElement;
    }
    return false;
  }
  function isRawBlockedField(el) {
    const tagName = el.tagName.toLowerCase();
    const type = (el.getAttribute("type") || "").toLowerCase();
    const blocked = ["email", "number", "date", "password", "hidden", "file", "radio", "checkbox", "tel", "url"];
    const inputEl = el;
    return isExplicitEnglishOnlyField(el) || blocked.includes(type) || tagName === "select" || tagName === "option" || el.isContentEditable || inputEl.readOnly || inputEl.disabled;
  }
  function hasDevanagari(text) {
    return DEVANAGARI_RE.test(String(text || ""));
  }
  function isNepaliTextContext(el) {
    if (hasDevanagari(el.getAttribute("placeholder")) || hasDevanagari(el.getAttribute("title"))) {
      return true;
    }
    let node = el;
    let depth = 0;
    while (node && node !== document.documentElement && depth < 8) {
      const tagName = node.tagName.toUpperCase();
      if ((CONTEXT_TAGS.has(tagName) || hasClass(node, "form-group") || hasClass(node, "row")) && hasDevanagari(node.textContent)) {
        return true;
      }
      if (tagName === "FORM") break;
      node = node.parentElement;
      depth++;
    }
    return false;
  }
  function isSkippedFieldName(el) {
    const fieldName = getFieldName(el);
    return SKIP_PARTS.some((part) => fieldName.includes(part));
  }
  function shouldAutoEnableNepali(el, autoEnable = true, disabledRoutes = []) {
    if (!autoEnable || isDisabledRoute(disabledRoutes) || isRawBlockedField(el)) return false;
    if (hasClass(el, "nepali-unicode") || isInsideEnglishContext(el)) return false;
    const tagName = el.tagName.toLowerCase();
    if (tagName !== "input" && tagName !== "textarea") return false;
    if (isSkippedFieldName(el)) return false;
    return isNepaliTextContext(el);
  }
  function shouldSkipField(el, autoEnable = true, disabledRoutes = []) {
    if (!el || isDisabledRoute(disabledRoutes)) return true;
    if (shouldAutoEnableNepali(el, autoEnable, disabledRoutes)) {
      el.classList.add("nepali-unicode");
      el.dataset.nepaliInputAuto = "1";
    }
    return isRawBlockedField(el) || isExplicitEnglishOnlyField(el) || !isExplicitNepaliField(el) && isInsideEnglishContext(el) || !hasClass(el, "nepali-unicode");
  }

  // src/dom/event-listener.ts
  function bindCompositionEvents(manager) {
    if (typeof document === "undefined") return;
    document.addEventListener("compositionstart", () => {
      manager.composing = true;
    }, true);
    document.addEventListener("compositionend", (event) => {
      manager.composing = false;
      const target = event.target;
      if (target) {
        manager.convertElement(target, false);
      }
    }, true);
  }
  function bindInputFocusBlur(manager) {
    if (typeof document === "undefined") return;
    document.addEventListener("input", (event) => {
      const target = event.target;
      if (target) manager.convertElement(target, false);
    }, true);
    document.addEventListener("focus", (event) => {
      const target = event.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        manager.onFieldFocus(target);
      }
    }, true);
    document.addEventListener("blur", (event) => {
      const target = event.target;
      if (target) manager.onFieldBlur(target);
    }, true);
  }
  function bindKeyAndMouse(manager) {
    if (typeof document === "undefined") return;
    document.addEventListener("keydown", (event) => manager.handleKeyDown(event), true);
    document.addEventListener("mousedown", (event) => {
      const target = event.target;
      if (target?.className?.includes?.("nepali-input-indicator")) {
        event.preventDefault();
        manager.toggleMode();
      } else if (target?.getAttribute?.("data-nepali-suggestion") === "1") {
        event.preventDefault();
        manager.acceptSuggestion();
      }
    }, true);
  }
  function bindScrollResizeObserver(manager) {
    if (typeof window === "undefined") return;
    window.addEventListener("scroll", () => manager.refreshUI(), { passive: true, capture: true });
    window.addEventListener("resize", () => manager.refreshUI(), { passive: true });
    if (typeof MutationObserver !== "undefined" && typeof document !== "undefined") {
      new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 1) {
              const el = node;
              if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                manager.initField(el);
              } else if (typeof el.querySelectorAll === "function") {
                manager.initAll(el);
              }
            }
          });
        });
      }).observe(document.documentElement, { childList: true, subtree: true });
    }
    if (typeof document !== "undefined") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => manager.initAll());
      } else {
        manager.initAll();
      }
    }
  }

  // src/constants/traditional-map.ts
  var TRADITIONAL_KEY_MAP = {
    "`": "\u091E",
    "1": "\u0967",
    "2": "\u0968",
    "3": "\u0969",
    "4": "\u096A",
    "5": "\u096B",
    "6": "\u096C",
    "7": "\u096D",
    "8": "\u096E",
    "9": "\u096F",
    "0": "\u0966",
    "-": "-",
    "=": "=",
    q: "\u0924\u094D\u0930",
    w: "\u0927",
    e: "\u092D",
    r: "\u091A",
    t: "\u0924",
    y: "\u0925",
    u: "\u0917",
    i: "\u0937",
    o: "\u092F",
    p: "\u0909",
    "[": "\u0943",
    "]": "\u0947",
    "\\": "\u094D\u0930",
    a: "\u092C",
    s: "\u0915",
    d: "\u092E",
    f: "\u093E",
    g: "\u0928",
    h: "\u091C",
    j: "\u0935",
    k: "\u092A",
    l: "\u093F",
    ";": "\u0938",
    "'": "\u0941",
    z: "\u0936",
    x: "\u0939",
    c: "\u0905",
    v: "\u0916",
    b: "\u0926",
    n: "\u0932",
    m: "\u092B",
    ",": "\u090F",
    ".": "\u0930",
    "/": "\u094D"
  };
  var TRADITIONAL_SHIFT_KEY_MAP = {
    "~": "\u091E\u094D",
    "!": "\u0967",
    "@": "\u0968",
    "#": "\u0969",
    "$": "\u096A",
    "%": "\u096B",
    "^": "\u096C",
    "&": "\u096D",
    "*": "\u096E",
    "(": "\u096F",
    ")": "\u0966",
    "_": "-",
    "+": "+",
    Q: "\u0924\u094D\u0924",
    W: "\u0922",
    E: "\u091D",
    R: "\u0908",
    T: "\u091F",
    Y: "\u0920",
    U: "\u0918",
    I: "\u0915\u094D\u0937",
    O: "\u0907",
    P: "\u090A",
    "{": "\u0930\u094D",
    "}": "\u0948",
    "|": "\u0936\u094D\u0930",
    A: "\u0906",
    S: "\u0936",
    D: "\u0927",
    F: "\u0942",
    G: "\u0918",
    H: "\u0905",
    J: "\u091D",
    K: "\u0916",
    L: "\u0940",
    ":": "\u0903",
    '"': "\u0942",
    Z: "\u0923",
    X: "\u0902",
    C: "\u091B",
    V: "\u0920",
    B: "\u0926\u094D\u092F",
    N: "\u0933",
    M: "\u0901",
    "<": "\u0910",
    ">": "\u0936\u094D\u0930",
    "?": "?"
  };

  // src/engine/traditional.ts
  function getTraditionalKeyValue(key) {
    return TRADITIONAL_SHIFT_KEY_MAP[key] || TRADITIONAL_KEY_MAP[key] || key;
  }

  // src/constants/devanagari.ts
  var INDEPENDENT_VOWELS = {
    a: "\u0905",
    aa: "\u0906",
    A: "\u0906",
    i: "\u0907",
    ee: "\u0908",
    ii: "\u0908",
    I: "\u0908",
    u: "\u0909",
    oo: "\u090A",
    uu: "\u090A",
    U: "\u090A",
    e: "\u090F",
    ai: "\u0910",
    o: "\u0913",
    au: "\u0914",
    ri: "\u090B"
  };
  var VOWEL_SIGNS = {
    a: "",
    aa: "\u093E",
    A: "\u093E",
    i: "\u093F",
    ee: "\u0940",
    ii: "\u0940",
    I: "\u0940",
    u: "\u0941",
    oo: "\u0942",
    uu: "\u0942",
    U: "\u0942",
    e: "\u0947",
    ai: "\u0948",
    o: "\u094B",
    au: "\u094C",
    ri: "\u0943"
  };
  var CONSONANTS = {
    ksh: "\u0915\u094D\u0937",
    x: "\u0915\u094D\u0937",
    gy: "\u091C\u094D\u091E",
    jn: "\u091C\u094D\u091E",
    tr: "\u0924\u094D\u0930",
    chh: "\u091B",
    Chh: "\u091B",
    kh: "\u0916",
    gh: "\u0918",
    ch: "\u091A",
    Ch: "\u091B",
    jh: "\u091D",
    th: "\u0925",
    dh: "\u0927",
    Th: "\u0920",
    Dh: "\u0922",
    ph: "\u092B",
    f: "\u092B",
    bh: "\u092D",
    sh: "\u0936",
    Sh: "\u0937",
    NG: "\u0919",
    ng: "\u0919",
    ny: "\u091E",
    k: "\u0915",
    q: "\u0915",
    g: "\u0917",
    c: "\u091A",
    j: "\u091C",
    z: "\u091C",
    T: "\u091F",
    D: "\u0921",
    N: "\u0923",
    t: "\u0924",
    d: "\u0926",
    n: "\u0928",
    p: "\u092A",
    b: "\u092C",
    m: "\u092E",
    y: "\u092F",
    r: "\u0930",
    l: "\u0932",
    v: "\u0935",
    w: "\u0935",
    s: "\u0938",
    h: "\u0939"
  };
  var DEFAULT_SPECIAL_WORDS = {
    // ── GREETINGS & BASICS ──
    namaste: "\u0928\u092E\u0938\u094D\u0924\u0947",
    namaskar: "\u0928\u092E\u0938\u094D\u0915\u093E\u0930",
    namaskaara: "\u0928\u092E\u0938\u094D\u0915\u093E\u0930",
    dhanyabad: "\u0927\u0928\u094D\u092F\u0935\u093E\u0926",
    dhanyabaad: "\u0927\u0928\u094D\u092F\u0935\u093E\u0926",
    dhanyawaad: "\u0927\u0928\u094D\u092F\u0935\u093E\u0926",
    swagatam: "\u0938\u094D\u0935\u093E\u0917\u0924\u092E\u094D",
    subhakamana: "\u0936\u0941\u092D\u0915\u093E\u092E\u0928\u093E",
    subhakamanaye: "\u0936\u0941\u092D\u0915\u093E\u092E\u0928\u093E",
    badhai: "\u092C\u0927\u093E\u0908",
    badai: "\u092C\u0927\u093E\u0908",
    subha: "\u0936\u0941\u092D",
    sital: "\u0936\u0940\u0924\u0932",
    hajur: "\u0939\u091C\u0941\u0930",
    hjur: "\u0939\u091C\u0941\u0930",
    hello: "\u0939\u0947\u0932\u094B",
    hallo: "\u0939\u0947\u0932\u094B",
    hi: "\u0939\u093E\u0908",
    bye: "\u092C\u093E\u0907",
    // ── INFORMAL CHAT (NEPANGLISH) ──
    k: "\u0915\u0947",
    ke: "\u0915\u0947",
    xa: "\u091B",
    xau: "\u091B\u094C",
    xaina: "\u091B\u0948\u0928",
    xain: "\u091B\u0948\u0928",
    cha: "\u091B",
    chha: "\u091B",
    chhaina: "\u091B\u0948\u0928",
    chaina: "\u091B\u0948\u0928",
    xan: "\u091B\u0928\u094D",
    chan: "\u091B\u0928\u094D",
    chhan: "\u091B\u0928\u094D",
    hunxa: "\u0939\u0941\u0928\u094D\u091B",
    huncha: "\u0939\u0941\u0928\u094D\u091B",
    hunna: "\u0939\u0941\u0928\u094D\u0928",
    hundaina: "\u0939\u0941\u0901\u0926\u0948\u0928",
    garxa: "\u0917\u0930\u094D\u091B",
    garcha: "\u0917\u0930\u094D\u091B",
    gardaina: "\u0917\u0930\u094D\u0926\u0948\u0928",
    garxu: "\u0917\u0930\u094D\u091B\u0941",
    garchu: "\u0917\u0930\u094D\u091B\u0941",
    aauxa: "\u0906\u0909\u0901\u091B",
    aaucha: "\u0906\u0909\u0901\u091B",
    aaudaina: "\u0906\u0909\u0901\u0926\u0948\u0928",
    janxa: "\u091C\u093E\u0928\u094D\u091B",
    jancha: "\u091C\u093E\u0928\u094D\u091B",
    jadaina: "\u091C\u093E\u0901\u0926\u0948\u0928",
    khanxa: "\u0916\u093E\u0928\u094D\u091B",
    khancha: "\u0916\u093E\u0928\u094D\u091B",
    khandaina: "\u0916\u093E\u0901\u0926\u0948\u0928",
    bhanxa: "\u092D\u0928\u094D\u091B",
    bhancha: "\u092D\u0928\u094D\u091B",
    sunxa: "\u0938\u0941\u0928\u094D\u091B",
    suncha: "\u0938\u0941\u0928\u094D\u091B",
    sakxa: "\u0938\u0915\u094D\u091B",
    sakcha: "\u0938\u0915\u094D\u091B",
    thik: "\u0920\u0940\u0915",
    Thik: "\u0920\u0940\u0915",
    thikai: "\u0920\u0940\u0915\u0948",
    haalkhabar: "\u0939\u093E\u0932\u0916\u092C\u0930",
    halkhabar: "\u0939\u093E\u0932\u0916\u092C\u0930",
    khabar: "\u0916\u092C\u0930",
    khabr: "\u0916\u092C\u0930",
    thaha: "\u0925\u093E\u0939\u093E",
    tha: "\u0925\u093E\u0939\u093E",
    thaxaina: "\u0925\u093E\u0939\u093E \u091B\u0948\u0928",
    malai: "\u092E\u0932\u093E\u0908",
    mlai: "\u092E\u0932\u093E\u0908",
    tapai: "\u0924\u092A\u093E\u0908\u0902",
    tapaai: "\u0924\u092A\u093E\u0908\u0902",
    tapailai: "\u0924\u092A\u093E\u0908\u0902\u0932\u093E\u0908",
    timi: "\u0924\u093F\u092E\u0940",
    timilai: "\u0924\u093F\u092E\u0940\u0932\u093E\u0908",
    timro: "\u0924\u093F\u092E\u094D\u0930\u094B",
    ma: "\u092E",
    mero: "\u092E\u0947\u0930\u094B",
    hamro: "\u0939\u093E\u092E\u094D\u0930\u094B",
    hami: "\u0939\u093E\u092E\u0940",
    kasto: "\u0915\u0938\u094D\u0924\u094B",
    kasta: "\u0915\u0938\u094D\u0924\u093E",
    kasti: "\u0915\u0938\u094D\u0924\u0940",
    yesto: "\u092F\u0938\u094D\u0924\u094B",
    testo: "\u0924\u094D\u092F\u0938\u094D\u0924\u094B",
    tyesto: "\u0924\u094D\u092F\u0938\u094D\u0924\u094B",
    kina: "\u0915\u093F\u0928",
    kin: "\u0915\u093F\u0928",
    kinaki: "\u0915\u093F\u0928\u0915\u093F",
    ahile: "\u0905\u0939\u093F\u0932\u0947",
    aile: "\u0905\u0939\u093F\u0932\u0947",
    pachi: "\u092A\u091B\u093F",
    paxi: "\u092A\u091B\u093F",
    aba: "\u0905\u092C",
    ab: "\u0905\u092C",
    ani: "\u0905\u0928\u093F",
    pani: "\u092A\u0928\u093F",
    pni: "\u092A\u0928\u093F",
    ni: "\u0928\u093F",
    na: "\u0928",
    la: "\u0932",
    po: "\u092A\u094B",
    ta: "\u0924",
    nai: "\u0928\u0948",
    chai: "\u091A\u093E\u0939\u093F\u0901",
    huss: "\u0939\u0938\u094D",
    hus: "\u0939\u0938\u094D",
    lau: "\u0932\u094C",
    lu: "\u0932\u0941",
    ho: "\u0939\u094B",
    haina: "\u0939\u0948\u0928",
    hoina: "\u0939\u094B\u0907\u0928",
    ra: "\u0930",
    tara: "\u0924\u0930",
    sabai: "\u0938\u092C\u0948",
    sbei: "\u0938\u092C\u0948",
    dherai: "\u0927\u0947\u0930\u0948",
    ali: "\u0905\u0932\u093F",
    alikati: "\u0905\u0932\u093F\u0915\u0924\u093F",
    ekdam: "\u090F\u0915\u0926\u092E",
    ekdum: "\u090F\u0915\u0926\u092E",
    sathi: "\u0938\u093E\u0925\u0940",
    saathi: "\u0938\u093E\u0925\u0940",
    sangai: "\u0938\u0901\u0917\u0948",
    bhai: "\u092D\u093E\u0908",
    dai: "\u0926\u093E\u0908",
    didi: "\u0926\u093F\u0926\u0940",
    bahini: "\u092C\u0939\u093F\u0928\u0940",
    baba: "\u092C\u093E\u092C\u093E",
    buwa: "\u092C\u0941\u0935\u093E",
    aama: "\u0906\u092E\u093E",
    mom: "\u092E\u092E\u0940",
    ghar: "\u0918\u0930",
    ghara: "\u0918\u0930",
    maile: "\u092E\u0948\u0932\u0947",
    usle: "\u0909\u0938\u0932\u0947",
    unle: "\u0909\u0928\u0932\u0947",
    jasle: "\u091C\u0938\u0932\u0947",
    kasle: "\u0915\u0938\u0932\u0947",
    kaha: "\u0915\u0939\u093E\u0901",
    kahan: "\u0915\u0939\u093E\u0901",
    kahile: "\u0915\u0939\u093F\u0932\u0947",
    kasari: "\u0915\u0938\u0930\u0940",
    // ── DISTRICTS OF NEPAL (77) & PLACES ──
    nepal: "\u0928\u0947\u092A\u093E\u0932",
    nepali: "\u0928\u0947\u092A\u093E\u0932\u0940",
    achham: "\u0905\u091B\u093E\u092E",
    arghakhanchi: "\u0905\u0930\u094D\u0918\u093E\u0916\u093E\u0901\u091A\u0940",
    baglung: "\u092C\u093E\u0917\u0932\u0941\u0919",
    baitadi: "\u092C\u0948\u0924\u0921\u0940",
    bajhang: "\u092C\u091D\u093E\u0919",
    bajura: "\u092C\u093E\u091C\u0941\u0930\u093E",
    banke: "\u092C\u093E\u0901\u0915\u0947",
    bara: "\u092C\u093E\u0930\u093E",
    bardiya: "\u092C\u0930\u094D\u0926\u093F\u092F\u093E",
    bhaktapur: "\u092D\u0915\u094D\u0924\u092A\u0941\u0930",
    bhojpur: "\u092D\u094B\u091C\u092A\u0941\u0930",
    chitwan: "\u091A\u093F\u0924\u0935\u0928",
    dadeldhura: "\u0921\u0921\u0947\u0932\u0927\u0941\u0930\u093E",
    dailekh: "\u0926\u0948\u0932\u0947\u0916",
    dang: "\u0926\u093E\u0919",
    darchula: "\u0926\u093E\u0930\u094D\u091A\u0941\u0932\u093E",
    dhading: "\u0927\u093E\u0926\u093F\u0919",
    dhankuta: "\u0927\u0928\u0915\u0941\u091F\u093E",
    dhanusha: "\u0927\u0928\u0941\u0937\u093E",
    dolakha: "\u0926\u094B\u0932\u0916\u093E",
    dolpa: "\u0921\u094B\u0932\u094D\u092A\u093E",
    doti: "\u0921\u094B\u091F\u0940",
    gorkha: "\u0917\u094B\u0930\u0916\u093E",
    gulmi: "\u0917\u0941\u0932\u094D\u092E\u0940",
    humla: "\u0939\u0941\u092E\u094D\u0932\u093E",
    ilam: "\u0907\u0932\u093E\u092E",
    jajarkot: "\u091C\u093E\u091C\u0930\u0915\u094B\u091F",
    jhapa: "\u091D\u093E\u092A\u093E",
    jumla: "\u091C\u0941\u092E\u094D\u0932\u093E",
    kailali: "\u0915\u0948\u0932\u093E\u0932\u0940",
    kalikot: "\u0915\u093E\u0932\u093F\u0915\u094B\u091F",
    kanchanpur: "\u0915\u091E\u094D\u091A\u0928\u092A\u0941\u0930",
    kapilvastu: "\u0915\u092A\u093F\u0932\u0935\u0938\u094D\u0924\u0941",
    kaski: "\u0915\u093E\u0938\u094D\u0915\u0940",
    kathmandu: "\u0915\u093E\u0920\u092E\u093E\u0921\u094C\u0902",
    ktm: "\u0915\u093E\u0920\u092E\u093E\u0921\u094C\u0902",
    kathmanDu: "\u0915\u093E\u0920\u092E\u093E\u0923\u094D\u0921\u0942",
    kavre: "\u0915\u093E\u092D\u094D\u0930\u0947",
    kavrepalanchok: "\u0915\u093E\u092D\u094D\u0930\u0947\u092A\u0932\u093E\u091E\u094D\u091A\u094B\u0915",
    khotang: "\u0916\u094B\u091F\u093E\u0919",
    lalitpur: "\u0932\u0932\u093F\u0924\u092A\u0941\u0930",
    lamjung: "\u0932\u092E\u091C\u0941\u0919",
    mahottari: "\u092E\u0939\u094B\u0924\u094D\u0924\u0930\u0940",
    makwanpur: "\u092E\u0915\u0935\u093E\u0928\u092A\u0941\u0930",
    manang: "\u092E\u0928\u093E\u0919",
    morang: "\u092E\u094B\u0930\u0919",
    mugu: "\u092E\u0941\u0917\u0941",
    mustang: "\u092E\u0941\u0938\u094D\u0924\u093E\u0919",
    myagdi: "\u092E\u094D\u092F\u093E\u0917\u094D\u0926\u0940",
    nawalparasi: "\u0928\u0935\u0932\u092A\u0930\u093E\u0938\u0940",
    nawalpur: "\u0928\u0935\u0932\u092A\u0941\u0930",
    parasi: "\u092A\u0930\u093E\u0938\u0940",
    nuwakot: "\u0928\u0941\u0935\u093E\u0915\u094B\u091F",
    okhaldhunga: "\u0913\u0916\u0932\u0922\u0941\u0902\u0917\u093E",
    palpa: "\u092A\u093E\u0932\u094D\u092A\u093E",
    panchthar: "\u092A\u093E\u0901\u091A\u0925\u0930",
    parbat: "\u092A\u0930\u094D\u0935\u0924",
    parsa: "\u092A\u0930\u094D\u0938\u093E",
    pyuthan: "\u092A\u094D\u092F\u0941\u0920\u093E\u0928",
    ramechhap: "\u0930\u093E\u092E\u0947\u091B\u093E\u092A",
    rasuwa: "\u0930\u0938\u0941\u0935\u093E",
    rautahat: "\u0930\u094C\u0924\u0939\u091F",
    rolpa: "\u0930\u094B\u0932\u094D\u092A\u093E",
    rukum: "\u0930\u0941\u0915\u0941\u092E",
    rupandehi: "\u0930\u0941\u092A\u0928\u094D\u0926\u0947\u0939\u0940",
    salyan: "\u0938\u0932\u094D\u092F\u093E\u0928",
    sankhuwasabha: "\u0938\u0902\u0916\u0941\u0935\u093E\u0938\u092D\u093E",
    saptari: "\u0938\u092A\u094D\u0924\u0930\u0940",
    sarlahi: "\u0938\u0930\u094D\u0932\u093E\u0939\u0940",
    sindhuli: "\u0938\u093F\u0928\u094D\u0927\u0941\u0932\u0940",
    sindhupalchok: "\u0938\u093F\u0928\u094D\u0927\u0941\u092A\u093E\u0932\u094D\u091A\u094B\u0915",
    siraha: "\u0938\u093F\u0930\u093E\u0939\u093E",
    solukhumbu: "\u0938\u094B\u0932\u0941\u0916\u0941\u092E\u094D\u092C\u0941",
    solu: "\u0938\u094B\u0932\u0941",
    sunsari: "\u0938\u0941\u0928\u0938\u0930\u0940",
    surkhet: "\u0938\u0941\u0930\u094D\u0916\u0947\u0924",
    syangja: "\u0938\u094D\u092F\u093E\u0919\u094D\u091C\u093E",
    tanahu: "\u0924\u0928\u0939\u0941\u0901",
    taplejung: "\u0924\u093E\u092A\u094D\u0932\u0947\u091C\u0941\u0919",
    terhathum: "\u0924\u0947\u0939\u094D\u0930\u0925\u0941\u092E",
    udayapur: "\u0909\u0926\u092F\u092A\u0941\u0930",
    // ── CITIES & LANDMARKS ──
    pokhara: "\u092A\u094B\u0916\u0930\u093E",
    pkr: "\u092A\u094B\u0916\u0930\u093E",
    biratnagar: "\u0935\u093F\u0930\u093E\u091F\u0928\u0917\u0930",
    janakpur: "\u091C\u0928\u0915\u092A\u0941\u0930",
    hetauda: "\u0939\u0947\u091F\u094C\u0902\u0921\u093E",
    hetaunda: "\u0939\u0947\u091F\u094C\u0902\u0921\u093E",
    butwal: "\u092C\u0941\u091F\u0935\u0932",
    dharan: "\u0927\u0930\u093E\u0928",
    birgunj: "\u0935\u0940\u0930\u0917\u0902\u091C",
    birganj: "\u0935\u0940\u0930\u0917\u0902\u091C",
    nepalgunj: "\u0928\u0947\u092A\u093E\u0932\u0917\u0902\u091C",
    nepalganj: "\u0928\u0947\u092A\u093E\u0932\u0917\u0902\u091C",
    bharatpur: "\u092D\u0930\u0924\u092A\u0941\u0930",
    dhangadhi: "\u0927\u0928\u0917\u0922\u0940",
    itahari: "\u0907\u091F\u0939\u0930\u0940",
    damak: "\u0926\u092E\u0915",
    birtamod: "\u092C\u093F\u0930\u094D\u0924\u093E\u092E\u094B\u0921",
    banepa: "\u092C\u0928\u0947\u092A\u093E",
    dhulikhel: "\u0927\u0941\u0932\u093F\u0916\u0947\u0932",
    nagarkot: "\u0928\u093E\u0917\u093E\u0930\u094D\u0915\u094B\u091F",
    tansen: "\u0924\u093E\u0928\u0938\u0947\u0928",
    lumbini: "\u0932\u0941\u092E\u094D\u092C\u093F\u0928\u0940",
    sagarmatha: "\u0938\u0917\u0930\u092E\u093E\u0925\u093E",
    everest: "\u090F\u092D\u0930\u0947\u0938\u094D\u091F",
    pashupatinath: "\u092A\u0936\u0941\u092A\u0924\u093F\u0928\u093E\u0925",
    swayambhunath: "\u0938\u094D\u0935\u092F\u092E\u094D\u092D\u0942\u0928\u093E\u0925",
    bouddhanath: "\u092C\u094C\u0926\u094D\u0927\u0928\u093E\u0925",
    boudha: "\u092C\u094C\u0926\u094D\u0927",
    patan: "\u092A\u093E\u091F\u0928",
    kirtipur: "\u0915\u0940\u0930\u094D\u0924\u093F\u092A\u0941\u0930",
    thamel: "\u0920\u092E\u0947\u0932",
    basantapur: "\u092C\u0938\u0928\u094D\u0924\u092A\u0941\u0930",
    durbar: "\u0926\u0930\u092C\u093E\u0930",
    marg: "\u092E\u093E\u0930\u094D\u0917",
    road: "\u0930\u094B\u0921",
    chowk: "\u091A\u094B\u0915",
    // ── NUMBERS & CURRENCY ──
    ek: "\u090F\u0915",
    dui: "\u0926\u0941\u0908",
    tin: "\u0924\u0940\u0928",
    char: "\u091A\u093E\u0930",
    panch: "\u092A\u093E\u0901\u091A",
    saat: "\u0938\u093E\u0924",
    aath: "\u0906\u0920",
    nau: "\u0928\u094C",
    das: "\u0926\u0938",
    saya: "\u0938\u092F",
    hajar: "\u0939\u091C\u093E\u0930",
    lakh: "\u0932\u093E\u0916",
    karod: "\u0915\u0930\u094B\u0921",
    rupaiya: "\u0930\u0941\u092A\u0948\u092F\u093E\u0901",
    rupiya: "\u0930\u0941\u092A\u0948\u092F\u093E\u0901",
    paisa: "\u092A\u0948\u0938\u093E",
    "1": "\u0967",
    "2": "\u0968",
    "3": "\u0969",
    "4": "\u096A",
    "5": "\u096B",
    "6": "\u096C",
    "7": "\u096D",
    "8": "\u096E",
    "9": "\u096F",
    "0": "\u0966",
    // ── COMMON FOOD & MISC ──
    khana: "\u0916\u093E\u0928\u093E",
    bhat: "\u092D\u093E\u0924",
    dal: "\u0926\u093E\u0932",
    tarkari: "\u0924\u0930\u0915\u093E\u0930\u0940",
    masu: "\u092E\u093E\u0938\u0941",
    macha: "\u092E\u093E\u091B\u093E",
    dudh: "\u0926\u0942\u0927",
    chiya: "\u091A\u093F\u092F\u093E",
    roti: "\u0930\u094B\u091F\u0940",
    momo: "\u092E\u094B\u092E\u094B",
    chowmein: "\u091A\u093E\u0909\u092E\u093F\u0928",
    ramro: "\u0930\u093E\u092E\u094D\u0930\u094B",
    naramro: "\u0928\u0930\u093E\u092E\u094D\u0930\u094B",
    thulo: "\u0920\u0942\u0932\u094B",
    sano: "\u0938\u093E\u0928\u094B",
    mahango: "\u092E\u0939\u0901\u0917\u094B",
    sasto: "\u0938\u0938\u094D\u0924\u094B",
    naya: "\u0928\u092F\u093E\u0901",
    purano: "\u092A\u0941\u0930\u093E\u0928\u094B",
    dharma: "\u0927\u0930\u094D\u092E",
    bhagwan: "\u092D\u0917\u0935\u093E\u0928",
    angrezi: "\u0905\u0902\u0917\u094D\u0930\u0947\u091C\u0940",
    english: "\u0907\u0902\u0917\u094D\u0932\u093F\u0938",
    geet: "\u0917\u0940\u0924",
    music: "\u092E\u094D\u092F\u0941\u091C\u093F\u0915",
    sangit: "\u0938\u0902\u0917\u0940\u0924",
    photo: "\u092B\u094B\u091F\u094B",
    video: "\u092D\u093F\u0921\u093F\u092F\u094B",
    phone: "\u092B\u094B\u0928",
    mobile: "\u092E\u094B\u092C\u093E\u0907\u0932",
    computer: "\u0915\u092E\u094D\u092A\u094D\u092F\u0941\u091F\u0930",
    internet: "\u0907\u0928\u094D\u091F\u0930\u0928\u0947\u091F",
    wifi: "\u0935\u093E\u0907\u092B\u093E\u0907",
    samachar: "\u0938\u092E\u093E\u091A\u093E\u0930",
    news: "\u0928\u094D\u092F\u0941\u091C",
    kura: "\u0915\u0941\u0930\u093E",
    kurakani: "\u0915\u0941\u0930\u093E\u0915\u093E\u0928\u0940",
    kitab: "\u0915\u093F\u0924\u093E\u092C",
    book: "\u092C\u0941\u0915",
    pustak: "\u092A\u0941\u0938\u094D\u0924\u0915",
    kalam: "\u0915\u0932\u092E",
    pen: "\u092A\u0947\u0928",
    name: "\u0928\u0947\u092E",
    thar: "\u0925\u0930",
    gau: "\u0917\u093E\u0909\u0901",
    gaun: "\u0917\u093E\u0909\u0901",
    sahar: "\u0936\u0939\u0930",
    city: "\u0938\u093F\u091F\u0940",
    tole: "\u091F\u094B\u0932",
    bazar: "\u092C\u091C\u093E\u0930",
    market: "\u092E\u093E\u0930\u094D\u0915\u0947\u091F",
    // ── PROFESSIONS, POSITIONS & GOVT ──
    army: "\u0906\u0930\u094D\u092E\u0940",
    police: "\u092A\u0941\u0932\u093F\u0938",
    prahari: "\u092A\u094D\u0930\u0939\u0930\u0940",
    sainik: "\u0938\u0948\u0928\u093F\u0915",
    inspector: "\u0907\u0928\u094D\u0938\u094D\u092A\u0947\u0915\u094D\u091F\u0930",
    dsp: "\u0921\u093F\u090F\u0938\u092A\u0940",
    sp: "\u090F\u0938\u092A\u0940",
    dig: "\u0921\u093F\u0906\u0907\u091C\u0940",
    igp: "\u0906\u0907\u091C\u093F\u092A\u0940",
    havaldar: "\u0939\u0935\u0932\u094D\u0926\u093E\u0930",
    sipahi: "\u0938\u093F\u092A\u093E\u0939\u0940",
    jamdar: "\u091C\u092E\u0926\u093E\u0930",
    subba: "\u0938\u0941\u092C\u094D\u092C\u093E",
    nayab: "\u0928\u093E\u092F\u092C",
    kharidar: "\u0916\u0930\u093F\u0926\u093E\u0930",
    adhikrit: "\u0905\u0927\u093F\u0915\u0943\u0924",
    officer: "\u0905\u092B\u093F\u0938\u0930",
    sachib: "\u0938\u091A\u093F\u0935",
    secretary: "\u0938\u0947\u0915\u094D\u0930\u0947\u091F\u0930\u0940",
    upsachib: "\u0909\u092A\u0938\u091A\u093F\u0935",
    mukhya: "\u092E\u0941\u0916\u094D\u092F",
    chief: "\u091A\u093F\u092B",
    clerk: "\u0915\u094D\u0932\u0930\u094D\u0915",
    lekhapal: "\u0932\u0947\u0916\u093E\u092A\u093E\u0932",
    accountant: "\u090F\u0915\u093E\u0909\u0928\u094D\u091F\u0947\u0928\u094D\u091F",
    hakim: "\u0939\u093E\u0915\u093F\u092E",
    karyalaya: "\u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F",
    office: "\u0905\u092B\u093F\u0938",
    manager: "\u092E\u094D\u092F\u093E\u0928\u0947\u091C\u0930",
    byabasthapak: "\u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E\u092A\u0915",
    staff: "\u0938\u094D\u091F\u093E\u092B",
    karmachari: "\u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940",
    security: "\u0938\u0947\u0915\u094D\u092F\u0941\u0941\u0930\u093F\u091F\u0940",
    guard: "\u0917\u093E\u0930\u094D\u0921",
    suraksha: "\u0938\u0941\u0930\u0915\u094D\u0937\u093E",
    driver: "\u0921\u094D\u0930\u093E\u0907\u092D\u0930",
    chalak: "\u091A\u093E\u0932\u0915",
    conductor: "\u0915\u0928\u094D\u0921\u0915\u094D\u091F\u0930",
    khalasi: "\u0916\u0932\u093E\u0938\u0940",
    doctor: "\u0921\u093E\u0915\u094D\u091F\u0930",
    dr: "\u0921\u093E.",
    nurse: "\u0928\u0930\u094D\u0938",
    compounder: "\u0915\u092E\u094D\u092A\u093E\u0909\u0928\u094D\u0921\u0930",
    engineer: "\u0907\u0928\u094D\u091C\u093F\u0928\u093F\u092F\u0930",
    er: "\u0907.",
    overseer: "\u0913\u092D\u0930\u0938\u093F\u092F\u0930",
    teacher: "\u091F\u093F\u091A\u0930",
    shikshak: "\u0936\u093F\u0915\u094D\u0937\u0915",
    sir: "\u0938\u0930",
    madam: "\u092E\u094D\u092F\u093E\u0921\u092E",
    miss: "\u092E\u093F\u0938",
    principal: "\u092A\u094D\u0930\u093F\u0928\u094D\u0938\u093F\u092A\u0932",
    professor: "\u092A\u094D\u0930\u094B\u092B\u0947\u0938\u0930",
    pradhyapak: "\u092A\u094D\u0930\u093E\u0927\u094D\u092F\u093E\u092A\u0915",
    lecturer: "\u0932\u0947\u0915\u094D\u091A\u0930\u0930",
    student: "\u0938\u094D\u091F\u0941\u0921\u0947\u0928\u094D\u091F",
    bidyarthi: "\u0935\u093F\u0926\u094D\u092F\u093E\u0930\u094D\u0925\u0940",
    bidesh: "\u0935\u093F\u0926\u0947\u0936",
    neta: "\u0928\u0947\u0924\u093E",
    leader: "\u0932\u093F\u0921\u0930",
    karyakarta: "\u0915\u093E\u0930\u094D\u092F\u0915\u0930\u094D\u0924\u093E",
    wada: "\u0935\u0921\u093E",
    ward: "\u0935\u093E\u0930\u094D\u0921",
    mayor: "\u092E\u0947\u092F\u0930",
    pramukh: "\u092A\u094D\u0930\u092E\u0941\u0916",
    upamayor: "\u0909\u092A\u092E\u0947\u092F\u0930",
    pilot: "\u092A\u093E\u0907\u0932\u091F",
    journalist: "\u091C\u0930\u094D\u0928\u093E\u0932\u093F\u0938\u094D\u091F",
    patrakar: "\u092A\u0924\u094D\u0930\u0915\u093E\u0930",
    lawyer: "\u0932\u092F\u0930",
    vakil: "\u0935\u0915\u093F\u0932",
    judge: "\u091C\u091C",
    nyayadhish: "\u0928\u094D\u092F\u093E\u092F\u093E\u0927\u0940\u0936",
    krishak: "\u0915\u0943\u0937\u0915",
    kisan: "\u0915\u093F\u0938\u093E\u0928",
    byapari: "\u0935\u094D\u092F\u093E\u092A\u093E\u0930\u0940",
    business: "\u092C\u093F\u091C\u0928\u0947\u0938",
    sarkar: "\u0938\u0930\u0915\u093E\u0930",
    government: "\u0917\u092D\u0930\u094D\u0928\u092E\u0947\u0928\u094D\u091F",
    desh: "\u0926\u0947\u0936",
    country: "\u0915\u0928\u094D\u091F\u094D\u0930\u0940",
    rashtra: "\u0930\u093E\u0937\u094D\u091F\u094D\u0930",
    pradhanmantri: "\u092A\u094D\u0930\u0927\u093E\u0928\u092E\u0928\u094D\u0924\u094D\u0930\u0940",
    pm: "\u092A\u093F\u090F\u092E",
    mantri: "\u092E\u0928\u094D\u0924\u094D\u0930\u0940",
    minister: "\u092E\u093F\u0928\u093F\u0938\u094D\u091F\u0930",
    nagarpalika: "\u0928\u0917\u0930\u092A\u093E\u0932\u093F\u0915\u093E",
    jilla: "\u091C\u093F\u0932\u094D\u0932\u093E",
    district: "\u0921\u093F\u0938\u094D\u091F\u094D\u0930\u093F\u0915\u094D\u091F",
    pradesh: "\u092A\u094D\u0930\u0926\u0947\u0936",
    gaunpalika: "\u0917\u093E\u0909\u0901\u092A\u093E\u0932\u093F\u0915\u093E",
    nibedan: "\u0928\u093F\u0935\u0947\u0926\u0928",
    praman: "\u092A\u094D\u0930\u092E\u093E\u0923",
    pramanpatra: "\u092A\u094D\u0930\u092E\u093E\u0923\u092A\u0924\u094D\u0930",
    nagarikta: "\u0928\u093E\u0917\u0930\u093F\u0915\u0924\u093E",
    sanvidhaan: "\u0938\u0902\u0935\u093F\u0927\u093E\u0928",
    kanun: "\u0915\u093E\u0928\u0941\u0928",
    adalat: "\u0905\u0926\u093E\u0932\u0924",
    court: "\u0915\u094B\u0930\u094D\u091F",
    shiksha: "\u0936\u093F\u0915\u094D\u0937\u093E",
    education: "\u090F\u091C\u0941\u0915\u0947\u0938\u0928",
    bidyalaya: "\u0935\u093F\u0926\u094D\u092F\u093E\u0932\u092F",
    school: "\u0938\u094D\u0915\u0941\u0932",
    vishwavidyalaya: "\u0935\u093F\u0936\u094D\u0935\u0935\u093F\u0926\u094D\u092F\u093E\u0932\u092F",
    university: "\u092F\u0941\u0928\u093F\u092D\u0930\u094D\u0938\u093F\u091F\u0940",
    aspatal: "\u0905\u0938\u094D\u092A\u0924\u093E\u0932",
    hospital: "\u0939\u0938\u094D\u092A\u093F\u091F\u0932",
    swasthya: "\u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F",
    health: "\u0939\u0947\u0932\u094D\u0925",
    // ── COMMON SURNAMES (THAR) & NAMES ──
    paudel: "\u092A\u094C\u0921\u0947\u0932",
    poudel: "\u092A\u094C\u0921\u0947\u0932",
    paudyal: "\u092A\u094C\u0921\u094D\u092F\u093E\u0932",
    shrestha: "\u0936\u094D\u0930\u0947\u0937\u094D\u0920",
    srestha: "\u0936\u094D\u0930\u0947\u0937\u094D\u0920",
    maharjan: "\u092E\u0939\u0930\u094D\u091C\u0928",
    raj: "\u0930\u093E\u091C",
    raaj: "\u0930\u093E\u091C",
    raaz: "\u0930\u093E\u091C",
    raja: "\u0930\u093E\u091C\u093E",
    raju: "\u0930\u093E\u091C\u0941",
    ram: "\u0930\u093E\u092E",
    raam: "\u0930\u093E\u092E",
    hari: "\u0939\u0930\u093F",
    shiva: "\u0936\u093F\u0935",
    sharma: "\u0936\u0930\u094D\u092E\u093E",
    acharya: "\u0906\u091A\u093E\u0930\u094D\u092F",
    thapa: "\u0925\u093E\u092A\u093E",
    khadka: "\u0916\u0921\u094D\u0915\u093E",
    karki: "\u0915\u093E\u0930\u094D\u0915\u0940",
    gurung: "\u0917\u0941\u0930\u0941\u0919",
    magar: "\u092E\u0917\u0930",
    tamang: "\u0924\u093E\u092E\u093E\u0919",
    adhikari: "\u0905\u0927\u093F\u0915\u093E\u0930\u0940",
    gautam: "\u0917\u094C\u0924\u092E",
    pokhrel: "\u092A\u094B\u0916\u0930\u0947\u0932",
    pandey: "\u092A\u093E\u0923\u094D\u0921\u0947",
    bhattarai: "\u092D\u091F\u094D\u091F\u0930\u093E\u0908",
    ghimire: "\u0918\u093F\u092E\u093F\u0930\u0947",
    dahal: "\u0926\u093E\u0939\u093E\u0932",
    basnet: "\u092C\u0938\u094D\u0928\u0947\u0924",
    regmi: "\u0930\u0947\u0917\u094D\u092E\u0940",
    subedi: "\u0938\u0941\u0935\u0947\u0926\u0940",
    neupane: "\u0928\u094D\u092F\u094C\u092A\u093E\u0928\u0947",
    pant: "\u092A\u0928\u094D\u0924",
    joshi: "\u091C\u094B\u0936\u0940",
    bhandari: "\u092D\u0923\u094D\u0921\u093E\u0930\u0940",
    singh: "\u0938\u093F\u0902\u0939",
    kumar: "\u0915\u0941\u092E\u093E\u0930",
    kumari: "\u0915\u0941\u092E\u093E\u0930\u0940",
    prakash: "\u092A\u094D\u0930\u0915\u093E\u0936",
    prasad: "\u092A\u094D\u0930\u0938\u093E\u0926",
    narayan: "\u0928\u093E\u0930\u093E\u092F\u0923",
    krishna: "\u0915\u0943\u0937\u094D\u0923",
    laxmi: "\u0932\u0915\u094D\u0937\u094D\u092E\u0940",
    lakshmi: "\u0932\u0915\u094D\u0937\u094D\u092E\u0940",
    bishnu: "\u0935\u093F\u0937\u094D\u0923\u0941",
    vishnu: "\u0935\u093F\u0937\u094D\u0923\u0941",
    bijay: "\u0935\u093F\u091C\u092F",
    vijay: "\u0935\u093F\u091C\u092F",
    maya: "\u092E\u093E\u092F\u093E",
    sita: "\u0938\u0940\u0924\u093E",
    gita: "\u0917\u0940\u0924\u093E",
    sunita: "\u0938\u0941\u0928\u093F\u0924\u093E",
    sanju: "\u0938\u0928\u094D\u091C\u0941",
    manoj: "\u092E\u0928\u094B\u091C",
    puja: "\u092A\u0942\u091C\u093E",
    pooja: "\u092A\u0942\u091C\u093E",
    samjhana: "\u0938\u092E\u094D\u091D\u0928\u093E",
    naam: "\u0928\u093E\u092E",
    nam: "\u0928\u093E\u092E",
    lai: "\u0932\u093E\u0908",
    bata: "\u092C\u093E\u091F"
  };
  var CONSONANT_KEYS = Object.keys(CONSONANTS).sort((a, b) => b.length - a.length);
  var VOWEL_KEYS = Object.keys(VOWEL_SIGNS).sort((a, b) => b.length - a.length);
  var INDEPENDENT_VOWEL_KEYS = Object.keys(INDEPENDENT_VOWELS).sort((a, b) => b.length - a.length);

  // src/engine/transliterator.ts
  function matchAt(str, index, keys, map) {
    for (const key of keys) {
      const slice = str.substr(index, key.length);
      const lowerKey = key.toLowerCase();
      if (slice === key && map.hasOwnProperty(key)) return key;
      if (slice.toLowerCase() === lowerKey) {
        if (map.hasOwnProperty(slice)) return slice;
        if (map.hasOwnProperty(lowerKey)) return lowerKey;
        if (map.hasOwnProperty(key)) return key;
      }
    }
    return "";
  }
  function processConsonantStep(word, i, consonantKey) {
    const consonant = CONSONANTS[consonantKey] || CONSONANTS[consonantKey.toLowerCase()];
    let nextIdx = i + consonantKey.length;
    const vowelKey = matchAt(word, nextIdx, VOWEL_KEYS, VOWEL_SIGNS);
    if (vowelKey) {
      const vowelSign = VOWEL_SIGNS[vowelKey] || VOWEL_SIGNS[vowelKey.toLowerCase()] || "";
      return { text: consonant + vowelSign, nextIndex: nextIdx + vowelKey.length };
    }
    const nextConsonant = matchAt(word, nextIdx, CONSONANT_KEYS, CONSONANTS);
    return { text: consonant + (nextConsonant ? "\u094D" : ""), nextIndex: nextIdx };
  }
  function transliterateWord(word, customWords = {}) {
    if (!word || !/^[A-Za-z]+$/.test(word)) return word;
    const lower = word.toLowerCase();
    if (customWords[lower]) return customWords[lower];
    if (DEFAULT_SPECIAL_WORDS[lower]) return DEFAULT_SPECIAL_WORDS[lower];
    let output = "";
    let i = 0;
    while (i < word.length) {
      const consonantKey = matchAt(word, i, CONSONANT_KEYS, CONSONANTS);
      if (consonantKey) {
        const step = processConsonantStep(word, i, consonantKey);
        output += step.text;
        i = step.nextIndex;
        continue;
      }
      const indVowelKey = matchAt(word, i, INDEPENDENT_VOWEL_KEYS, INDEPENDENT_VOWELS);
      if (indVowelKey) {
        output += INDEPENDENT_VOWELS[indVowelKey] || INDEPENDENT_VOWELS[indVowelKey.toLowerCase()];
        i += indVowelKey.length;
        continue;
      }
      output += word.charAt(i);
      i++;
    }
    return output;
  }
  function convertText(value, caretPosition = value.length, forceFinalWord = true, customWords = {}) {
    let result = "";
    let lastIndex = 0;
    let newCaret = caretPosition;
    const conversions = [];
    value.replace(/[A-Za-z]+/g, (match, offset) => {
      const end = offset + match.length;
      const cursorInside = caretPosition > offset && caretPosition < end;
      const hasSeparator = end < value.length && !/[A-Za-z]/.test(value.charAt(end));
      const shouldConvert = !cursorInside && (forceFinalWord || hasSeparator);
      result += value.slice(lastIndex, offset);
      if (shouldConvert) {
        const converted = transliterateWord(match, customWords);
        result += converted;
        if (converted !== match) conversions.push({ original: match, converted });
        if (end <= caretPosition) newCaret += converted.length - match.length;
      } else {
        result += match;
      }
      lastIndex = end;
      return match;
    });
    result += value.slice(lastIndex);
    return { value: result, caret: Math.max(0, newCaret), conversions };
  }
  function getCurrentRomanWordRange(value, caret = value.length) {
    let start = caret;
    let end = caret;
    while (start > 0 && /[A-Za-z]/.test(value.charAt(start - 1))) start--;
    while (end < value.length && /[A-Za-z]/.test(value.charAt(end))) end++;
    return { start, end, word: value.slice(start, end) };
  }
  function getSuggestions(word, customWords = {}) {
    if (!word || !/^[A-Za-z]+$/.test(word)) return [];
    const suggestions = [];
    const converted = transliterateWord(word, customWords);
    if (converted && converted !== word) suggestions.push(converted);
    const lower = word.toLowerCase();
    const special = customWords[lower] || DEFAULT_SPECIAL_WORDS[lower];
    if (special && !suggestions.includes(special)) suggestions.push(special);
    return suggestions.slice(0, 3);
  }

  // src/events/emitter.ts
  var EventEmitter = class {
    listeners = /* @__PURE__ */ new Map();
    on(event, callback) {
      if (!this.listeners.has(event)) {
        this.listeners.set(event, /* @__PURE__ */ new Set());
      }
      this.listeners.get(event).add(callback);
      return () => this.off(event, callback);
    }
    off(event, callback) {
      this.listeners.get(event)?.delete(callback);
    }
    emit(event, ...args) {
      this.listeners.get(event)?.forEach((fn) => {
        try {
          fn(...args);
        } catch (err) {
          console.error(`Error in EventEmitter '${event}' listener:`, err);
        }
      });
    }
  };

  // src/dom/positioner.ts
  function escapeHtml(value) {
    return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function isDarkMode(theme) {
    if (theme === "dark") return true;
    if (theme === "light") return false;
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  }
  function getFieldRect(el) {
    const rect = el.getBoundingClientRect();
    return {
      left: window.pageXOffset + rect.left,
      top: window.pageYOffset + rect.top,
      bottom: window.pageYOffset + rect.bottom
    };
  }

  // src/ui/indicator.ts
  var IndicatorUI = class {
    element = null;
    ensureElement(theme, customClass) {
      if (this.element) return this.element;
      const dark = isDarkMode(theme);
      const indicator = document.createElement("span");
      indicator.className = `nepali-input-indicator ${customClass}`.trim();
      indicator.setAttribute("role", "status");
      indicator.setAttribute("aria-live", "polite");
      indicator.style.cssText = [
        "position:absolute",
        "z-index:99999",
        "display:none",
        dark ? "background:#0f172a" : "background:#34495e",
        "color:#fff",
        "font-size:11px",
        "line-height:1",
        "padding:4px 6px",
        "border-radius:3px",
        "box-shadow:0 2px 6px rgba(0,0,0,.2)",
        "cursor:pointer"
      ].join(";");
      document.body.appendChild(indicator);
      this.element = indicator;
      return indicator;
    }
    show(el, enabled, mode, theme, customClass) {
      const indicator = this.ensureElement(theme, customClass);
      const rect = getFieldRect(el);
      const modeLabel = mode === "traditional" ? "Traditional" : "Romanized";
      indicator.title = "Click or press Ctrl+Shift+Space to switch Romanized/Traditional mode";
      indicator.textContent = enabled ? `\u0928\u0947\u092A\u093E\u0932\u0940 ${modeLabel} (click switch)` : "\u0928\u0947\u092A\u093E\u0932\u0940 OFF (Ctrl+Space)";
      indicator.style.left = `${rect.left}px`;
      indicator.style.top = `${rect.top - 24}px`;
      indicator.style.display = "inline-block";
    }
    hide() {
      if (this.element) {
        this.element.style.display = "none";
      }
    }
  };

  // src/ui/suggestion.ts
  var SuggestionUI = class {
    element = null;
    targetEl = null;
    selectedValue = "";
    ensureElement(theme, customClass) {
      if (this.element) return this.element;
      const dark = isDarkMode(theme);
      const suggestion = document.createElement("div");
      suggestion.className = `nepali-input-suggestion ${customClass}`.trim();
      suggestion.setAttribute("role", "listbox");
      suggestion.setAttribute("aria-label", "Nepali transliteration suggestions");
      suggestion.style.cssText = [
        "position:absolute",
        "z-index:99998",
        "display:none",
        dark ? "background:#1e293b" : "background:#fff",
        dark ? "color:#f8fafc" : "color:#2c3e50",
        "font-size:12px",
        "line-height:1.35",
        "padding:5px 6px",
        dark ? "border:1px solid #334155" : "border:1px solid #b9c4cf",
        "border-radius:4px",
        "box-shadow:0 2px 8px rgba(0,0,0,.18)",
        "max-width:260px"
      ].join(";");
      document.body.appendChild(suggestion);
      this.element = suggestion;
      return suggestion;
    }
    getTarget() {
      return this.targetEl;
    }
    getValue() {
      return this.selectedValue;
    }
    show(el, word, suggestions, theme, customClass) {
      if (!suggestions.length) {
        this.hide();
        return;
      }
      const popup = this.ensureElement(theme, customClass);
      const rect = getFieldRect(el);
      const dark = isDarkMode(theme);
      this.targetEl = el;
      this.selectedValue = suggestions[0];
      const safeWord = escapeHtml(word);
      const safeSuggestion = escapeHtml(suggestions[0]);
      const btnStyle = dark ? "border:0;background:#334155;color:#38bdf8;padding:2px 6px;border-radius:3px;cursor:pointer;" : "border:0;background:#edf5ff;color:#1f5f99;padding:2px 6px;border-radius:3px;cursor:pointer;";
      popup.innerHTML = `<b>${safeWord}</b> &rarr; <button type="button" data-nepali-suggestion="1" style="${btnStyle}">${safeSuggestion}</button><span style="color:#94a3b8;margin-left:6px;">Enter/Tab</span>`;
      popup.style.left = `${rect.left}px`;
      popup.style.top = `${rect.bottom + 3}px`;
      popup.style.display = "block";
    }
    hide() {
      this.targetEl = null;
      this.selectedValue = "";
      if (this.element) {
        this.element.style.display = "none";
      }
    }
  };

  // src/nepali-input.ts
  var NepaliInputManager = class {
    enabled;
    mode;
    autoEnable;
    theme;
    indicatorClass;
    suggestionClass;
    disabledRoutes;
    customWords;
    emitter = new EventEmitter();
    indicatorUI = new IndicatorUI();
    suggestionUI = new SuggestionUI();
    composing = false;
    inserting = false;
    activeField = null;
    constructor(options = {}) {
      this.enabled = options.enabled ?? true;
      this.mode = options.mode ?? this.getStoredMode();
      this.autoEnable = options.autoEnable ?? true;
      this.theme = options.theme ?? "auto";
      this.indicatorClass = options.indicatorClass ?? "";
      this.suggestionClass = options.suggestionClass ?? "";
      this.disabledRoutes = options.disabledRoutes ?? [];
      this.customWords = options.customWords ?? {};
      this.initListeners();
    }
    configure(options) {
      if (options.enabled !== void 0) this.enabled = options.enabled;
      if (options.mode !== void 0) this.mode = options.mode;
      if (options.autoEnable !== void 0) this.autoEnable = options.autoEnable;
      if (options.theme !== void 0) this.theme = options.theme;
      if (options.indicatorClass !== void 0) this.indicatorClass = options.indicatorClass;
      if (options.suggestionClass !== void 0) this.suggestionClass = options.suggestionClass;
      if (options.disabledRoutes !== void 0) this.disabledRoutes = options.disabledRoutes;
      if (options.customWords) this.addCustomWords(options.customWords);
      if (this.activeField) this.updateUI(this.activeField);
    }
    on(event, callback) {
      return this.emitter.on(event, callback);
    }
    off(event, callback) {
      this.emitter.off(event, callback);
    }
    getStoredMode() {
      try {
        return typeof window !== "undefined" && window.localStorage?.getItem("nepaliInputMode") === "traditional" ? "traditional" : "romanized";
      } catch {
        return "romanized";
      }
    }
    storeMode(mode) {
      try {
        if (typeof window !== "undefined" && window.localStorage) window.localStorage.setItem("nepaliInputMode", mode);
      } catch {
      }
    }
    isEnabled() {
      return this.enabled;
    }
    enable() {
      this.enabled = true;
      this.emitter.emit("toggle", true);
      if (this.activeField) this.updateUI(this.activeField);
    }
    disable() {
      this.enabled = false;
      this.suggestionUI.hide();
      this.emitter.emit("toggle", false);
      if (this.activeField) this.updateUI(this.activeField);
    }
    toggle() {
      this.enabled ? this.disable() : this.enable();
    }
    getMode() {
      return this.mode;
    }
    setMode(mode) {
      this.mode = mode;
      this.storeMode(mode);
      this.suggestionUI.hide();
      this.emitter.emit("modeChange", mode);
      if (this.activeField) this.updateUI(this.activeField);
    }
    toggleMode() {
      this.setMode(this.mode === "romanized" ? "traditional" : "romanized");
    }
    addCustomWords(words) {
      this.customWords = { ...this.customWords, ...words };
    }
    transliterateWord(word) {
      return transliterateWord(word, this.customWords);
    }
    convertText(value, caretPosition = value.length, forceFinalWord = true) {
      const result = convertText(value, caretPosition, forceFinalWord, this.customWords);
      result.conversions.forEach(({ original, converted }) => this.emitter.emit("transliterate", original, converted));
      return result;
    }
    getCurrentRomanWordRange(el) {
      const caret = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      return getCurrentRomanWordRange(el.value || "", caret);
    }
    getSuggestions(word) {
      return getSuggestions(word, this.customWords);
    }
    shouldSkip(el) {
      return shouldSkipField(el, this.autoEnable, this.disabledRoutes);
    }
    convertElement(el, forceFinalWord = false) {
      if (this.shouldSkip(el) || !this.enabled || this.mode !== "romanized" || this.composing || this.inserting) return;
      const originalValue = el.value;
      const caret = typeof el.selectionStart === "number" ? el.selectionStart : originalValue.length;
      const converted = this.convertText(originalValue, caret, forceFinalWord);
      if (converted.value !== originalValue) {
        this.inserting = true;
        el.value = converted.value;
        if (typeof el.setSelectionRange === "function") el.setSelectionRange(converted.caret, converted.caret);
        this.inserting = false;
        this.dispatchChange(el);
      }
    }
    dispatchChange(el) {
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    insertTextAtCursor(el, text) {
      this.inserting = true;
      let success = false;
      try {
        if (typeof document !== "undefined" && typeof document.queryCommandSupported === "function" && document.queryCommandSupported("insertText")) {
          el.focus();
          success = document.execCommand("insertText", false, text);
        }
      } catch {
        success = false;
      }
      if (!success) {
        const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
        const end = typeof el.selectionEnd === "number" ? el.selectionEnd : start;
        el.value = el.value.slice(0, start) + text + el.value.slice(end);
        if (typeof el.setSelectionRange === "function") el.setSelectionRange(start + text.length, start + text.length);
      }
      this.inserting = false;
    }
    handleKeyDown(event) {
      if (event.ctrlKey && event.shiftKey && !event.altKey && (event.code === "Space" || event.keyCode === 32)) {
        this.toggleMode();
        event.preventDefault();
        return true;
      }
      if (event.ctrlKey && !event.shiftKey && !event.altKey && (event.code === "Space" || event.keyCode === 32)) {
        this.toggle();
        event.preventDefault();
        return true;
      }
      if ((event.key === "Enter" || event.key === "Tab") && this.suggestionUI.getValue() && this.acceptSuggestion()) {
        event.preventDefault();
        return true;
      }
      return this.handlePrintableKey(event);
    }
    handlePrintableKey(event) {
      const el = event.target;
      if (!el || this.shouldSkip(el) || !this.enabled || this.composing || event.ctrlKey || event.metaKey || event.altKey) return false;
      if (typeof event.key !== "string" || event.key.length !== 1 || !/^[\x20-\x7E]$/.test(event.key)) return false;
      event.preventDefault();
      if (this.mode === "traditional") {
        this.insertTextAtCursor(el, getTraditionalKeyValue(event.key));
        this.suggestionUI.hide();
      } else {
        this.insertTextAtCursor(el, event.key);
        this.convertElement(el, !/[A-Za-z]/.test(event.key));
        this.updateSuggestion(el);
      }
      return true;
    }
    acceptSuggestion() {
      const el = this.suggestionUI.getTarget();
      const value = this.suggestionUI.getValue();
      if (!el || !value) return false;
      const range = this.getCurrentRomanWordRange(el);
      if (!range.word) {
        this.suggestionUI.hide();
        return false;
      }
      this.inserting = true;
      el.value = el.value.slice(0, range.start) + value + el.value.slice(range.end);
      if (typeof el.setSelectionRange === "function") el.setSelectionRange(range.start + value.length, range.start + value.length);
      this.inserting = false;
      this.dispatchChange(el);
      this.suggestionUI.hide();
      return true;
    }
    updateSuggestion(el) {
      if (this.shouldSkip(el) || !this.enabled || this.mode !== "romanized") {
        this.suggestionUI.hide();
        return;
      }
      const range = this.getCurrentRomanWordRange(el);
      this.suggestionUI.show(el, range.word, this.getSuggestions(range.word), this.theme, this.suggestionClass);
    }
    updateUI(el) {
      if (this.shouldSkip(el)) {
        this.indicatorUI.hide();
        this.suggestionUI.hide();
        return;
      }
      this.indicatorUI.show(el, this.enabled, this.mode, this.theme, this.indicatorClass);
      this.updateSuggestion(el);
    }
    refreshUI() {
      if (this.activeField) this.updateUI(this.activeField);
    }
    onFieldFocus(target) {
      this.initField(target);
      if (!this.shouldSkip(target)) this.activeField = target;
      this.updateUI(target);
    }
    onFieldBlur(target) {
      this.convertElement(target, true);
      this.indicatorUI.hide();
      if (this.activeField === target) this.activeField = null;
      setTimeout(() => this.suggestionUI.hide(), 120);
    }
    initField(el) {
      if (this.shouldSkip(el)) return;
      el.setAttribute("title", `${this.enabled ? "Nepali Unicode " + (this.mode === "traditional" ? "Traditional" : "Romanized") + " ON" : "Nepali Unicode OFF"} - Ctrl+Space ON/OFF, Ctrl+Shift+Space mode`);
      el.dataset.nepaliInputReady = "1";
    }
    initAll(root) {
      const scope = root || document;
      scope.querySelectorAll("input, textarea").forEach((field) => this.initField(field));
    }
    initListeners() {
      bindCompositionEvents(this);
      bindInputFocusBlur(this);
      bindKeyAndMouse(this);
      bindScrollResizeObserver(this);
    }
  };
  var nepaliInput = new NepaliInputManager();
  if (typeof window !== "undefined") {
    window.NepaliInput = nepaliInput;
  }

  // src/preeti.ts
  var replaceSymbols = (chunk, symbolsLength, symbolsOne, symbolsTwo) => {
    let modifiedChunk = chunk;
    const symbolMap = {};
    for (let i = 0; i < symbolsLength; i++) {
      symbolMap[symbolsOne[i]] = symbolsTwo[i];
    }
    Object.entries(symbolMap).forEach(([symbol, replacement]) => {
      modifiedChunk = modifiedChunk.split(symbol).join(replacement);
    });
    modifiedChunk = modifiedChunk.replace(/l([^\s])/g, "$1\u093F");
    modifiedChunk = modifiedChunk.replace(/ि्([^िःँं़])/g, "\u094D$1\u093F");
    modifiedChunk = modifiedChunk.replace(/िं्([^िःँं़])/g, "\u094D$1\u093F\u0902");
    modifiedChunk = modifiedChunk.replace(/=/g, ".").replace(/_/g, ")").replace(/Ö/g, "=").replace(/Ù/g, ";").replace(/…/g, "\u2018").replace(/Ú/g, "\u2019").replace(/Û/g, "!").replace(/Ü/g, "%").replace(/æ/g, "\u201C").replace(/Æ/g, "\u201D").replace(/±/g, "+").replace(/-/g, "(").replace(/</g, "?");
    return modifiedChunk;
  };
  var preetiToUnicode = (textToConvert) => {
    const symbolsOne = ["\xE7", "\u02DC", ".", "'m", "]m", "Fmf", "Fm", ")", "!", "@", "#", "$", "%", "^", "&", "*", "(", "k|m", "em", "km", "Qm", "qm", "N\u02DC", "\xA1", "\xA2", "1", "2", "4", ">", "?", "B", "I", "Q", "\xDF", "q", "\u201E", "\u2039", "\u2022", "\u203A", "\xA7", "\xB0", "\xB6", "\xBF", "\xC5", "\xCB", "\xCC", "\xCD", "\xCE", "\xDD", "\xE5", "6\xAB", "7\xAB", "8\xAB", "9\xAB", "\xD8", "|", "8\xDE", "9\xDE", "S", "s", "V", "v", "U", "u", "\xA3", "3", "\xAA", "R", "r", "5", "H", "h", "\u2030", "\xB4", "~", "`", "6", "7", "8", "9", "0", "T", "t", "Y", "y", "b", "W", "w", "G", "g", "K", "k", "\u02C6", "A", "a", "E", "e", "D", "d", "o", "/", "N", "n", "J", "j", "Z", "z", "i", ":", ";", "X", "x", "cf\u2018", "c\u2018f", "cf}", "cf]", "cf", "c", "O{", "O", "pm", "p", "C", "P]", "P", "f\u2018", '"', "'", "+", "f", "[", "\\", "]", "}", "F", "L", "M", "\u094D\u093E", "\u094D\u094B", "\u094D\u094C", "\u0905\u094B", "\u0905\u093E", "\u0906\u0948", "\u0906\u0947", "\u093E\u094B", "\u093E\u0945", "\u093E\u094B", "\u0902\u0941", "\u0947\u0947", "\u0905\u0948", "\u093E\u094B", "\u0905\u0947", "\u0902\u093E", "\u0905\u0945", "\u093E\u0948", "\u0948\u093E", "\u0902\u0943", "\u0901\u093E", "\u0901\u0942", "\u0947\u093E", "\u0902\u0947"];
    const symbolsTwo = ["\u0950", "\u093D", "\u0964", "m'", "m]", "mfF", "mF", "\u0966", "\u0967", "\u0968", "\u0969", "\u096A", "\u096B", "\u096C", "\u096D", "\u096E", "\u096F", "\u092B\u094D\u0930", "\u091D", "\u092B", "\u0915\u094D\u0924", "\u0915\u094D\u0930", "\u0932", "\u091C\u094D\u091E\u094D", "\u0926\u094D\u0918", "\u091C\u094D\u091E", "\u0926\u094D\u0926", "\u0926\u094D\u0927", "\u0936\u094D\u0930", "\u0930\u0941", "\u0926\u094D\u092F", "\u0915\u094D\u0937\u094D", "\u0924\u094D\u0924", "\u0926\u094D\u092E", "\u0924\u094D\u0930", "\u0927\u094D\u0930", "\u0919\u094D\u0918", "\u0921\u094D\u0921", "\u0926\u094D\u0930", "\u091F\u094D\u091F", "\u0921\u094D\u0922", "\u0920\u094D\u0920", "\u0930\u0942", "\u0939\u0943", "\u0919\u094D\u0917", "\u0924\u094D\u0930", "\u0919\u094D\u0915", "\u0919\u094D\u0916", "\u091F\u094D\u0920", "\u0926\u094D\u0935", "\u091F\u094D\u0930", "\u0920\u094D\u0930", "\u0921\u094D\u0930", "\u0922\u094D\u0930", "\u094D\u092F", "\u094D\u0930", "\u0921\u093C", "\u0922\u093C", "\u0915\u094D", "\u0915", "\u0916\u094D", "\u0916", "\u0917\u094D", "\u0917", "\u0918\u094D", "\u0918", "\u0919", "\u091A\u094D", "\u091A", "\u091B", "\u091C\u094D", "\u091C", "\u091D\u094D", "\u091D", "\u091E\u094D", "\u091E", "\u091F", "\u0920", "\u0921", "\u0922", "\u0923\u094D", "\u0924\u094D", "\u0924", "\u0925\u094D", "\u0925", "\u0926", "\u0927\u094D", "\u0927", "\u0928\u094D", "\u0928", "\u092A\u094D", "\u092A", "\u092B\u094D", "\u092C\u094D", "\u092C", "\u092D\u094D", "\u092D", "\u092E\u094D", "\u092E", "\u092F", "\u0930", "\u0932\u094D", "\u0932", "\u0935\u094D", "\u0935", "\u0936\u094D", "\u0936", "\u0937\u094D", "\u0938\u094D", "\u0938", "\u0939\u094D", "\u0939", "\u0911", "\u0911", "\u0914", "\u0913", "\u0906", "\u0905", "\u0908", "\u0907", "\u090A", "\u0909", "\u090B", "\u0910", "\u090F", "\u0949", "\u0942", "\u0941", "\u0902", "\u093E", "\u0943", "\u094D", "\u0947", "\u0948", "\u0901", "\u0940", "\u0903", "", "\u0947", "\u0948", "\u0913", "\u0906", "\u0914", "\u0913", "\u094B", "\u0949", "\u094B", "\u0941\u0902", "\u0947", "\u0905\u200D\u0948", "\u094B", "\u0905\u200D\u0947", "\u093E\u0902", "\u0905\u200D\u0945", "\u094C", "\u094C", "\u0943\u0902", "\u093E\u0901", "\u0942\u0901", "\u094B", "\u0947\u0902"];
    const symbolsLength = symbolsOne.length;
    const maxTextSize = 6e3;
    const processedChunks = [];
    let startIndex = 0;
    let endIndex = 0;
    let hasNextChunk = true;
    while (hasNextChunk) {
      startIndex = endIndex;
      if (endIndex < textToConvert.length - maxTextSize) {
        endIndex += maxTextSize;
        while (textToConvert.charAt(endIndex) !== " ") {
          endIndex--;
        }
      } else {
        endIndex = textToConvert.length;
        hasNextChunk = false;
      }
      const chunk = textToConvert.substring(startIndex, endIndex);
      const processedChunk = replaceSymbols(chunk, symbolsLength, symbolsOne, symbolsTwo);
      processedChunks.push(processedChunk);
    }
    return processedChunks.join("");
  };
  var preeti_default = preetiToUnicode;

  // src/unicode.ts
  var replaceSymbols2 = (textToConvert, symbolCount, symbolsToReplace, correspondingUnicodeSymbols) => {
    let result = textToConvert;
    if (result !== "") {
      for (let symbolIdx = 0; symbolIdx < symbolCount; symbolIdx++) {
        let index = result.indexOf(symbolsToReplace[symbolIdx]);
        while (index !== -1) {
          result = result.replace(symbolsToReplace[symbolIdx], correspondingUnicodeSymbols[symbolIdx]);
          index = result.indexOf(symbolsToReplace[symbolIdx], index + 1);
        }
      }
      let positionOfI = result.indexOf("l");
      while (positionOfI !== -1) {
        let nextChar = result.charAt(positionOfI + 1);
        let charToReplace = "l" + nextChar;
        result = result.replace(charToReplace, nextChar + "\u093F");
        positionOfI = result.indexOf("l", positionOfI + 1);
      }
      let positionOfWrongEe = result.indexOf("\u093F\u094D");
      while (positionOfWrongEe !== -1) {
        let consonantNextToWrongEe = result.charAt(positionOfWrongEe + 2);
        let charToReplace = "\u093F\u094D" + consonantNextToWrongEe;
        result = result.replace(charToReplace, "\u094D" + consonantNextToWrongEe + "\u093F");
        positionOfWrongEe = result.indexOf("\u093F\u094D", positionOfWrongEe + 2);
      }
      const setOfMatras = "\u093E \u093F \u0940 \u0941 \u0942 \u0943 \u0947 \u0948 \u094B \u094C \u0902 : \u0901 \u0945";
      let positionOfReph = result.indexOf("{");
      while (positionOfReph > 0) {
        let probablePositionOfHalfR = positionOfReph - 1;
        let charAtProbablePositionOfHalfR = result.charAt(probablePositionOfHalfR);
        while (setOfMatras.includes(charAtProbablePositionOfHalfR)) {
          probablePositionOfHalfR = probablePositionOfHalfR - 1;
          charAtProbablePositionOfHalfR = result.charAt(probablePositionOfHalfR);
        }
        let charToConvert = result.substr(probablePositionOfHalfR, positionOfReph - probablePositionOfHalfR);
        let newReplacementString = "\u0930\u094D" + charToConvert;
        let charToReplace = charToConvert + "{";
        result = result.replace(charToReplace, newReplacementString);
        positionOfReph = result.indexOf("{");
      }
      result = result.replace(/=/g, ".").replace(/_/g, ")").replace(/Ö/g, "=").replace(/Ù/g, ";").replace(/…/g, "\u2018").replace(/Ú/g, "\u2019").replace(/Û/g, "!").replace(/Ü/g, "%").replace(/æ/g, "\u201C").replace(/Æ/g, "\u201D").replace(/±/g, "+").replace(/-/g, "(").replace(/</g, "?");
    }
    return result;
  };
  var convertToUnicode = (textToConvert) => {
    const symbolsToReplace = [
      "\xE7",
      "\u02DC",
      ".",
      "'m",
      "]m",
      "Fmf",
      "Fm",
      ")",
      "!",
      "@",
      "#",
      "$",
      "%",
      "^",
      "&",
      "*",
      "(",
      "k|m",
      "em",
      "km",
      "Qm",
      "qm",
      "Nf",
      "\xA1",
      "\xA2",
      "1",
      "2",
      "4",
      ">",
      "?",
      "B",
      "I",
      "Q",
      "\xDF",
      "q",
      "\u201E",
      "\u2039",
      "\u2022",
      "\u203A",
      "\xA7",
      "\xB0",
      "\xB6",
      "\xBF",
      "\xC5",
      "\xCB",
      "\xCC",
      "\xCD",
      "\xCE",
      "\xDD",
      "\xE5",
      "6\xAB",
      "7\xAB",
      "8\xAB",
      "9\xAB",
      "\xD8",
      "|",
      "8\xDE",
      "9\xDE",
      "S",
      "s",
      "V",
      "v",
      "U",
      "u",
      "\xA3",
      "3",
      "\xAA",
      "R",
      "r",
      "5",
      "H",
      "h",
      "\u2030",
      "\xB4",
      "~",
      "`",
      "6",
      "7",
      "8",
      "9",
      "0",
      "T",
      "t",
      "Y",
      "y",
      "b",
      "W",
      "w",
      "G",
      "g",
      "K",
      "k",
      "\u02C6",
      "A",
      "a",
      "E",
      "e",
      "D",
      "d",
      "o",
      "/",
      "N",
      "n",
      "J",
      "j",
      "Z",
      "z",
      "i",
      ":",
      ";",
      "X",
      "x",
      "cf\u2018",
      "c\u2018f",
      "cf}",
      "cf]",
      "cf",
      "c",
      "O{",
      "O",
      "pm",
      "p",
      "C",
      "P]",
      "P",
      "f\u2018",
      '"',
      "'",
      "+",
      "f",
      "[",
      "\\",
      "]",
      "}",
      "F",
      "L",
      "M",
      "\u094D\u093E",
      "\u094D\u094B",
      "\u094D\u094C",
      "\u0905\u094B",
      "\u0905\u093E",
      "\u0906\u0948",
      "\u0906\u0947",
      "\u093E\u094B",
      "\u093E\u0945",
      "\u093E\u094B",
      "\u0902\u0941",
      "\u0947\u0947",
      "\u0905\u0948",
      "\u093E\u094B",
      "\u0905\u0947",
      "\u0902\u093E",
      "\u0905\u0945",
      "\u093E\u0948",
      "\u0948\u093E",
      "\u0902\u0943",
      "\u0901\u093E",
      "\u0901\u0942",
      "\u0947\u093E",
      "\u0902\u0947"
    ];
    const correspondingUnicodeSymbols = [
      "\u0950",
      "\u093D",
      "\u0964",
      "m'",
      "m]",
      "mfF",
      "mF",
      "\u0966",
      "\u0967",
      "\u0968",
      "\u0969",
      "\u096A",
      "\u096B",
      "\u096C",
      "\u096D",
      "\u096E",
      "\u096F",
      "\u092B\u094D\u0930",
      "\u091D",
      "\u092B",
      "\u0915\u094D\u0924",
      "\u0915\u094D\u0930",
      "\u0932",
      "\u091C\u094D\u091E\u094D",
      "\u0926\u094D\u0918",
      "\u091C\u094D\u091E",
      "\u0926\u094D\u0926",
      "\u0926\u094D\u0927",
      "\u0936\u094D\u0930",
      "\u0930\u0941",
      "\u0926\u094D\u092F",
      "\u0915\u094D\u0937\u094D",
      "\u0924\u094D\u0924",
      "\u0926\u094D\u092E",
      "\u0924\u094D\u0930",
      "\u0927\u094D\u0930",
      "\u0919\u094D\u0918",
      "\u0921\u094D\u0921",
      "\u0926\u094D\u0930",
      "\u091F\u094D\u091F",
      "\u0921\u094D\u0922",
      "\u0920\u094D\u0920",
      "\u0930\u0942",
      "\u0939\u0943",
      "\u0919\u094D\u0917",
      "\u0924\u094D\u0930",
      "\u0919\u094D\u0915",
      "\u0919\u094D\u0916",
      "\u091F\u094D\u0920",
      "\u0926\u094D\u0935",
      "\u091F\u094D\u0930",
      "\u0920\u094D\u0930",
      "\u0921\u094D\u0930",
      "\u0922\u094D\u0930",
      "\u094D\u092F",
      "\u094D\u0930",
      "\u095C",
      "\u095D",
      "\u0915\u094D",
      "\u0915",
      "\u0916\u094D",
      "\u0916",
      "\u0917\u094D",
      "\u0917",
      "\u0918\u094D",
      "\u0918",
      "\u0919",
      "\u091A\u094D",
      "\u091A",
      "\u091B",
      "\u091C\u094D",
      "\u091C",
      "\u091D\u094D",
      "\u091D",
      "\u091E\u094D",
      "\u091E",
      "\u091F",
      "\u0920",
      "\u0921",
      "\u0922",
      "\u0923\u094D",
      "\u0924\u094D",
      "\u0924",
      "\u0925\u094D",
      "\u0925",
      "\u0926",
      "\u0927\u094D",
      "\u0927",
      "\u0928\u094D",
      "\u0928",
      "\u092A\u094D",
      "\u092A",
      "\u092B\u094D",
      "\u092C\u094D",
      "\u092C",
      "\u092D\u094D",
      "\u092D",
      "\u092E\u094D",
      "\u092E",
      "\u092F",
      "\u0930",
      "\u0932\u094D",
      "\u0932",
      "\u0935\u094D",
      "\u0935",
      "\u0936\u094D",
      "\u0936",
      "\u0937\u094D",
      "\u0938\u094D",
      "\u0938",
      "\u0939\u094D",
      "\u0939",
      "\u0911",
      "\u0911",
      "\u0914",
      "\u0913",
      "\u0906",
      "\u0905",
      "\u0908",
      "\u0907",
      "\u090A",
      "\u0909",
      "\u090B",
      "\u0910",
      "\u090F",
      "\u0949",
      "\u0942",
      "\u0941",
      "\u0902",
      "\u093E",
      "\u0943",
      "\u094D",
      "\u0947",
      "\u0948",
      "\u0901",
      "\u0940",
      "\u0903",
      "",
      "\u0947",
      "\u0948",
      "\u0913",
      "\u0906",
      "\u0914",
      "\u0913",
      "\u094B",
      "\u0949",
      "\u094B",
      "\u0941\u0902",
      "\u0947",
      "\u0905\u200D\u0948",
      "\u094B",
      "\u0905\u200D\u0947",
      "\u093E\u0902",
      "\u0905\u200D\u0945",
      "\u094C",
      "\u094C",
      "\u0943\u0902",
      "\u093E\u0901",
      "\u0942\u0901",
      "\u094B",
      "\u0947\u0902"
    ];
    const symbolCount = symbolsToReplace.length;
    return replaceSymbols2(textToConvert, symbolCount, symbolsToReplace, correspondingUnicodeSymbols);
  };
  var unicode_default = convertToUnicode;

  // src/index.ts
  var index_default = nepaliInput;
  return __toCommonJS(index_exports);
})();

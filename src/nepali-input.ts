import { DEFAULT_SPECIAL_WORDS } from "./constants/devanagari";
import { shouldSkipField } from "./dom/detector";
import {
  bindGlobalManager,
  markLocallyManaged,
  unmarkLocallyManaged,
} from "./dom/event-listener";
import { setNativeValue } from "./dom/value";
import { getTraditionalKeyValue } from "./engine/traditional";
import {
  convertText as engineConvertText,
  getCurrentRomanWordRange,
  getSuggestions as engineGetSuggestions,
  transliterateWord as engineTransliterateWord,
  TransliterationResult,
  WordRange,
} from "./engine/transliterator";
import {
  EventCallback,
  EventEmitter,
  NepaliInputEvent,
} from "./events/emitter";
import { IndicatorUI } from "./ui/indicator";
import { SuggestionUI } from "./ui/suggestion";

export type InputMode = "romanized" | "traditional";
export type ThemeMode = "light" | "dark" | "auto";
export type { TransliterationResult, WordRange };

export interface NepaliInputOptions {
  enabled?: boolean;
  mode?: InputMode;
  autoEnable?: boolean;
  theme?: ThemeMode;
  indicatorClass?: string;
  suggestionClass?: string;
  disabledRoutes?: (string | RegExp)[];
  customWords?: Record<string, string>;
  /** Set to false for element-scoped managers (e.g. the React hook) that bind their own field. */
  bindGlobal?: boolean;
}

const DEVANAGARI_DIGIT_RE = /[0-9\u0966-\u096F]/;
const ASCII_WORD_CHAR_RE = /[A-Za-z0-9]/;

function isAsciiWordChar(char: string): boolean {
  return char !== "" && ASCII_WORD_CHAR_RE.test(char);
}

function normalizeCustomWords(
  words: Record<string, string>,
): Record<string, string> {
  const normalized: Record<string, string> = {};
  for (const [key, value] of Object.entries(words || {})) {
    normalized[key.toLowerCase()] = value;
  }
  return normalized;
}

export class NepaliInputManager {
  private enabled: boolean;
  private mode: InputMode;
  private autoEnable: boolean;
  private theme: ThemeMode;
  private indicatorClass: string;
  private suggestionClass: string;
  private disabledRoutes: (string | RegExp)[];
  private customWords: Record<string, string>;

  private emitter = new EventEmitter();
  private indicatorUI: IndicatorUI;
  private suggestionUI: SuggestionUI;

  public composing = false;
  private inserting = false;
  private destroyed = false;
  private activeField: HTMLInputElement | HTMLTextAreaElement | null = null;
  private globalCleanup: (() => void) | null = null;
  private localCleanups = new Map<HTMLElement, () => void>();
  private blurTimer: ReturnType<typeof setTimeout> | null = null;
  private themeMedia: MediaQueryList | null = null;
  private themeMediaHandler: (() => void) | null = null;
  private initializedFields = new WeakSet<HTMLElement>();

  constructor(options: NepaliInputOptions = {}) {
    this.enabled = options.enabled ?? true;
    this.mode = options.mode ?? this.getStoredMode();
    this.autoEnable = options.autoEnable ?? true;
    this.theme = options.theme ?? "auto";
    this.indicatorClass = options.indicatorClass ?? "";
    this.suggestionClass = options.suggestionClass ?? "";
    this.disabledRoutes = options.disabledRoutes ?? [];
    this.customWords = normalizeCustomWords(options.customWords ?? {});
    this.indicatorUI = new IndicatorUI(() => {
      this.toggleMode();
    });
    this.suggestionUI = new SuggestionUI((value) => {
      this.acceptSuggestion(value);
    });
    this.initListeners(options.bindGlobal !== false);
    this.syncThemeListener();
  }

  public isDestroyed(): boolean {
    return this.destroyed;
  }

  public configure(
    options: Partial<NepaliInputOptions>,
    resetMissing = false,
  ): void {
    if (this.destroyed) return;
    const previousEnabled = this.enabled;
    const previousMode = this.mode;
    const previousTheme = this.theme;

    const nextEnabled =
      options.enabled !== undefined
        ? options.enabled
        : resetMissing
          ? true
          : this.enabled;
    const nextMode =
      options.mode !== undefined
        ? options.mode
        : resetMissing
          ? this.getStoredMode()
          : this.mode;
    const nextAutoEnable =
      options.autoEnable !== undefined
        ? options.autoEnable
        : resetMissing
          ? true
          : this.autoEnable;
    const nextTheme =
      options.theme !== undefined
        ? options.theme
        : resetMissing
          ? "auto"
          : this.theme;
    const nextIndicatorClass =
      options.indicatorClass !== undefined
        ? options.indicatorClass
        : resetMissing
          ? ""
          : this.indicatorClass;
    const nextSuggestionClass =
      options.suggestionClass !== undefined
        ? options.suggestionClass
        : resetMissing
          ? ""
          : this.suggestionClass;
    const nextDisabledRoutes =
      options.disabledRoutes !== undefined
        ? options.disabledRoutes
        : resetMissing
          ? []
          : this.disabledRoutes;

    this.enabled = nextEnabled;
    this.mode = nextMode;
    this.autoEnable = nextAutoEnable;
    this.theme = nextTheme;
    this.indicatorClass = nextIndicatorClass;
    this.suggestionClass = nextSuggestionClass;
    this.disabledRoutes = nextDisabledRoutes;

    if (options.customWords !== undefined)
      this.setCustomWords(options.customWords);
    else if (resetMissing) this.setCustomWords({});

    if (previousTheme !== this.theme) this.syncThemeListener();
    if (previousMode !== this.mode) {
      this.suggestionUI.hide();
      this.emitter.emit("modeChange", this.mode);
    }
    if (previousEnabled !== this.enabled) {
      if (!this.enabled) this.suggestionUI.hide();
      this.emitter.emit("toggle", this.enabled);
    }
    if (previousMode !== this.mode || previousEnabled !== this.enabled)
      this.refreshFieldTitles();
    if (this.activeField) this.updateUI(this.activeField);
  }

  public on(event: NepaliInputEvent, callback: EventCallback): () => void {
    if (this.destroyed) return () => {};
    return this.emitter.on(event, callback);
  }
  public off(event: NepaliInputEvent, callback: EventCallback): void {
    if (this.destroyed) return;
    this.emitter.off(event, callback);
  }

  private getStoredMode(): InputMode {
    try {
      return typeof window !== "undefined" &&
        window.localStorage?.getItem("nepaliInputMode") === "traditional"
        ? "traditional"
        : "romanized";
    } catch {
      return "romanized";
    }
  }

  private storeMode(mode: InputMode): void {
    try {
      if (typeof window !== "undefined" && window.localStorage)
        window.localStorage.setItem("nepaliInputMode", mode);
    } catch {}
  }

  public isEnabled(): boolean {
    return this.enabled;
  }
  public enable(): void {
    if (this.destroyed) return;
    if (this.enabled) return;
    this.enabled = true;
    this.emitter.emit("toggle", true);
    this.refreshFieldTitles();
    if (this.activeField) this.updateUI(this.activeField);
  }
  public disable(): void {
    if (this.destroyed) return;
    if (!this.enabled) return;
    this.enabled = false;
    this.suggestionUI.hide();
    this.emitter.emit("toggle", false);
    this.refreshFieldTitles();
    if (this.activeField) this.updateUI(this.activeField);
  }
  public toggle(): void {
    this.enabled ? this.disable() : this.enable();
  }
  public getMode(): InputMode {
    return this.mode;
  }
  public setMode(mode: InputMode): void {
    if (this.destroyed) return;
    this.mode = mode;
    this.storeMode(mode);
    this.suggestionUI.hide();
    this.emitter.emit("modeChange", mode);
    this.refreshFieldTitles();
    if (this.activeField) this.updateUI(this.activeField);
  }
  public toggleMode(): void {
    this.setMode(this.mode === "romanized" ? "traditional" : "romanized");
  }

  public getCustomWords(): Record<string, string> {
    return { ...this.customWords };
  }
  public addCustomWords(words: Record<string, string>): void {
    if (this.destroyed) return;
    this.customWords = { ...this.customWords, ...normalizeCustomWords(words) };
    if (this.activeField) this.updateSuggestion(this.activeField);
  }
  public setCustomWords(words: Record<string, string>): void {
    if (this.destroyed) return;
    this.customWords = normalizeCustomWords(words);
    if (this.activeField) this.updateSuggestion(this.activeField);
  }
  public removeCustomWords(words: string | string[]): void {
    if (this.destroyed) return;
    const list = typeof words === "string" ? [words] : words;
    const next = { ...this.customWords };
    for (const word of list) delete next[word.toLowerCase()];
    this.customWords = next;
    if (this.activeField) this.updateSuggestion(this.activeField);
  }

  public transliterateWord(word: string): string {
    return engineTransliterateWord(word, this.customWords);
  }

  public convertText(
    value: string,
    caretPosition = value.length,
    forceFinalWord = true,
  ): TransliterationResult {
    const result = engineConvertText(
      value,
      caretPosition,
      forceFinalWord,
      this.customWords,
    );
    if (!this.destroyed) {
      result.conversions.forEach(({ original, converted }) =>
        this.emitter.emit("transliterate", original, converted),
      );
    }
    return result;
  }

  public getCurrentRomanWordRange(
    el: HTMLInputElement | HTMLTextAreaElement,
  ): WordRange {
    const caret =
      typeof el.selectionStart === "number"
        ? el.selectionStart
        : el.value.length;
    return getCurrentRomanWordRange(el.value || "", caret);
  }

  public getSuggestions(word: string): string[] {
    return engineGetSuggestions(word, this.customWords);
  }
  public shouldSkip(el: HTMLElement | null): boolean {
    return shouldSkipField(el, this.autoEnable, this.disabledRoutes);
  }

  public convertElement(
    el: HTMLInputElement | HTMLTextAreaElement,
    forceFinalWord = false,
  ): void {
    if (
      this.destroyed ||
      this.shouldSkip(el) ||
      !this.enabled ||
      this.mode !== "romanized" ||
      this.composing ||
      this.inserting
    )
      return;
    const originalValue = el.value;
    if (!ASCII_WORD_CHAR_RE.test(originalValue)) return;
    const caret =
      typeof el.selectionStart === "number"
        ? el.selectionStart
        : originalValue.length;
    const converted = this.convertText(originalValue, caret, forceFinalWord);

    if (converted.value !== originalValue) {
      this.applyValue(el, converted.value, converted.caret, true);
    }
  }

  private applyValue(
    el: HTMLInputElement | HTMLTextAreaElement,
    value: string,
    caret: number,
    dispatchChange: boolean,
  ): void {
    this.inserting = true;
    setNativeValue(el, value);
    if (typeof el.setSelectionRange === "function")
      el.setSelectionRange(caret, caret);
    this.inserting = false;
    if (dispatchChange) this.dispatchChange(el);
  }

  private dispatchInput(el: HTMLElement): void {
    if (typeof el.dispatchEvent !== "function" || typeof Event === "undefined")
      return;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }

  private dispatchChange(el: HTMLElement): void {
    if (typeof el.dispatchEvent !== "function" || typeof Event === "undefined")
      return;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  private insertTextAtCursor(
    el: HTMLInputElement | HTMLTextAreaElement,
    text: string,
  ): void {
    this.inserting = true;
    let success = false;
    try {
      if (
        typeof document !== "undefined" &&
        typeof document.queryCommandSupported === "function" &&
        document.queryCommandSupported("insertText")
      ) {
        el.focus();
        success = document.execCommand("insertText", false, text);
      }
    } catch {
      success = false;
    }

    if (!success) {
      const start =
        typeof el.selectionStart === "number"
          ? el.selectionStart
          : el.value.length;
      const end = typeof el.selectionEnd === "number" ? el.selectionEnd : start;
      setNativeValue(el, el.value.slice(0, start) + text + el.value.slice(end));
      if (typeof el.setSelectionRange === "function")
        el.setSelectionRange(start + text.length, start + text.length);
      this.dispatchInput(el);
    }
    this.inserting = false;
  }

  private isKnownNepaliWord(token: string): boolean {
    const lower = token.toLowerCase();
    return Boolean(this.customWords[lower] || DEFAULT_SPECIAL_WORDS[lower]);
  }

  private looksLikeUrlOrFileToken(token: string): boolean {
    if (!token) return false;
    if (/^[A-Za-z][A-Za-z0-9+.-]*:\/\//.test(token)) return true;
    if (/[@._\-]/.test(token)) return true;
    if (/^(?:https?|ftp|file|mailto|www|localhost)$/i.test(token)) return true;
    if (/\d/.test(token)) return true;
    // Bare hostname/file labels (e.g. `example` in `example.com`) have no protocol prefix
    // yet. Prefer a literal period for lowercase ASCII labels that are not recognized words.
    if (/^[a-z][a-z0-9-]*$/.test(token) && !this.isKnownNepaliWord(token))
      return true;
    return false;
  }

  private shouldKeepLiteralPeriod(
    el: HTMLInputElement | HTMLTextAreaElement,
    start: number,
    end: number,
  ): boolean {
    if (start !== end) return true;
    const value = el.value;
    const previousChar = start > 0 ? value.charAt(start - 1) : "";
    const nextChar = start < value.length ? value.charAt(start) : "";

    if (
      DEVANAGARI_DIGIT_RE.test(previousChar) ||
      DEVANAGARI_DIGIT_RE.test(nextChar)
    )
      return true;
    if (/[A-Za-z0-9]/.test(nextChar)) return true;

    const tokenMatch = /([^\s]+)$/.exec(value.slice(0, start));
    const token = tokenMatch ? tokenMatch[1] : "";
    if (!token) return false;
    if (this.looksLikeUrlOrFileToken(token)) return true;

    if (/[A-Za-z]/.test(token)) {
      const converted = this.transliterateWord(token);
      if (/[A-Za-z]/.test(converted)) return true;
    }
    return false;
  }

  private shouldSkipTokenConversion(token: string): boolean {
    if (!token) return false;
    if (/^[A-Za-z][A-Za-z0-9+.-]*:\/\//.test(token)) return true;
    if (/[@/\\:]/.test(token)) return true;
    if (token.includes("_")) return true;
    if (/^[a-z][a-z0-9-]*\.$/.test(token) && !this.isKnownNepaliWord(token))
      return true;
    if (/[A-Za-z]/.test(token) && /\.[A-Za-z0-9]/.test(token)) return true;
    if (/^\d+(?:\.\d+){2,}\.?$/.test(token)) return true;
    return false;
  }

  private getTokenBeforeCaret(
    el: HTMLInputElement | HTMLTextAreaElement,
  ): string {
    const caret =
      typeof el.selectionStart === "number"
        ? el.selectionStart
        : el.value.length;
    const tokenMatch = /([^\s]+)$/.exec(el.value.slice(0, caret));
    return tokenMatch ? tokenMatch[1] : "";
  }

  private insertRomanizedPeriod(
    el: HTMLInputElement | HTMLTextAreaElement,
  ): boolean {
    const start =
      typeof el.selectionStart === "number"
        ? el.selectionStart
        : el.value.length;
    const end = typeof el.selectionEnd === "number" ? el.selectionEnd : start;
    const previousChar =
      start === end && start > 0 ? el.value.charAt(start - 1) : "";

    if (previousChar === "।") {
      if (typeof el.setSelectionRange === "function")
        el.setSelectionRange(start - 1, start);
      this.insertTextAtCursor(el, ".");
      return true;
    }

    const token = this.getTokenBeforeCaret(el);
    if (this.shouldKeepLiteralPeriod(el, start, end)) {
      this.insertTextAtCursor(el, ".");
      return !this.shouldSkipTokenConversion(token);
    }

    this.insertTextAtCursor(el, "।");
    return true;
  }

  private convertWordBeforeCaret(
    el: HTMLInputElement | HTMLTextAreaElement,
  ): void {
    if (
      this.destroyed ||
      this.shouldSkip(el) ||
      !this.enabled ||
      this.mode !== "romanized" ||
      this.composing ||
      this.inserting
    )
      return;
    const value = el.value;
    const caret =
      typeof el.selectionStart === "number" ? el.selectionStart : value.length;

    let end = caret;
    while (end > 0 && !isAsciiWordChar(value.charAt(end - 1))) end--;
    if (end === 0) return;

    let start = end;
    while (start > 0 && isAsciiWordChar(value.charAt(start - 1))) start--;
    if (start === end) return;

    let tokenStart = start;
    while (tokenStart > 0 && !/\s/.test(value.charAt(tokenStart - 1)))
      tokenStart--;
    let tokenEnd = end;
    while (tokenEnd < value.length && !/\s/.test(value.charAt(tokenEnd)))
      tokenEnd++;
    if (this.shouldSkipTokenConversion(value.slice(tokenStart, tokenEnd)))
      return;

    const word = value.slice(start, end);
    const converted = this.convertText(word, word.length, true).value;
    if (converted === word) return;

    const newValue = value.slice(0, start) + converted + value.slice(end);
    this.applyValue(
      el,
      newValue,
      caret + (converted.length - word.length),
      true,
    );
  }

  public handleKeyDown(event: KeyboardEvent): boolean {
    if (this.destroyed) return false;
    if (
      event.ctrlKey &&
      event.shiftKey &&
      !event.altKey &&
      (event.code === "Space" || event.keyCode === 32)
    ) {
      this.toggleMode();
      event.preventDefault();
      return true;
    }
    if (
      event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      (event.code === "Space" || event.keyCode === 32)
    ) {
      this.toggle();
      event.preventDefault();
      return true;
    }
    if (this.suggestionUI.isVisible()) {
      if (event.key === "ArrowDown") {
        this.suggestionUI.moveSelection(1);
        event.preventDefault();
        return true;
      }
      if (event.key === "ArrowUp") {
        this.suggestionUI.moveSelection(-1);
        event.preventDefault();
        return true;
      }
      if (event.key === "Escape") {
        this.suggestionUI.hide();
        event.preventDefault();
        return true;
      }
    }
    if (
      (event.key === "Enter" || event.key === "Tab") &&
      this.suggestionUI.getValue() &&
      this.acceptSuggestion()
    ) {
      event.preventDefault();
      return true;
    }
    return this.handlePrintableKey(event);
  }

  private handlePrintableKey(event: KeyboardEvent): boolean {
    const el = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (
      !el ||
      this.shouldSkip(el) ||
      !this.enabled ||
      this.composing ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    )
      return false;
    if (
      typeof event.key !== "string" ||
      event.key.length !== 1 ||
      !/^[\x20-\x7E]$/.test(event.key)
    )
      return false;

    event.preventDefault();
    if (this.mode === "traditional") {
      this.insertTextAtCursor(el, getTraditionalKeyValue(event.key));
      this.suggestionUI.hide();
    } else {
      if (event.key === ".") {
        const convertBefore = this.insertRomanizedPeriod(el);
        if (convertBefore) this.convertWordBeforeCaret(el);
      } else {
        this.insertTextAtCursor(el, event.key);
        if (!/[A-Za-z]/.test(event.key)) this.convertWordBeforeCaret(el);
      }
      this.updateSuggestion(el);
    }
    return true;
  }

  public acceptSuggestion(valueOverride?: string): boolean {
    if (this.destroyed) return false;
    const el = this.suggestionUI.getTarget();
    const value = valueOverride || this.suggestionUI.getValue();
    if (!el || !value) return false;

    const range = this.getCurrentRomanWordRange(el);
    if (!range.word) {
      this.suggestionUI.hide();
      return false;
    }

    this.inserting = true;
    setNativeValue(
      el,
      el.value.slice(0, range.start) + value + el.value.slice(range.end),
    );
    if (typeof el.setSelectionRange === "function")
      el.setSelectionRange(
        range.start + value.length,
        range.start + value.length,
      );
    this.inserting = false;
    this.dispatchChange(el);
    this.suggestionUI.hide();
    return true;
  }

  public updateSuggestion(el: HTMLInputElement | HTMLTextAreaElement): void {
    if (this.destroyed) return;
    if (this.shouldSkip(el) || !this.enabled || this.mode !== "romanized") {
      this.suggestionUI.hide();
      return;
    }
    const range = this.getCurrentRomanWordRange(el);
    this.suggestionUI.show(
      el,
      range.word,
      this.getSuggestions(range.word),
      this.theme,
      this.suggestionClass,
    );
  }

  public handleSelectionChange(): void {
    if (this.destroyed) return;
    if (this.activeField) this.updateSuggestion(this.activeField);
  }

  public updateUI(el: HTMLInputElement | HTMLTextAreaElement): void {
    if (this.destroyed) return;
    if (this.shouldSkip(el)) {
      this.indicatorUI.hide();
      this.suggestionUI.hide();
      return;
    }
    this.initField(el);
    this.indicatorUI.show(
      el,
      this.enabled,
      this.mode,
      this.theme,
      this.indicatorClass,
    );
    this.updateSuggestion(el);
  }

  public refreshUI(): void {
    if (!this.destroyed && this.activeField) this.updateUI(this.activeField);
  }
  public onFieldFocus(target: HTMLInputElement | HTMLTextAreaElement): void {
    if (this.destroyed) return;
    this.clearBlurTimer();
    this.initField(target);
    if (!this.shouldSkip(target)) this.activeField = target;
    this.updateUI(target);
  }

  public onFieldBlur(target: HTMLInputElement | HTMLTextAreaElement): void {
    if (this.destroyed) return;
    this.convertElement(target, true);
    this.indicatorUI.hide();
    if (this.activeField === target) this.activeField = null;
    this.clearBlurTimer();
    this.blurTimer = setTimeout(() => {
      this.blurTimer = null;
      if (!this.destroyed) this.suggestionUI.hide();
    }, 120);
  }

  public initField(el: HTMLElement): void {
    if (this.destroyed || this.shouldSkip(el)) return;
    this.initializedFields.add(el);
    this.applyFieldTitle(el);
    el.dataset.nepaliInputReady = "1";
  }

  private applyFieldTitle(el: HTMLElement): void {
    el.setAttribute(
      "title",
      `${this.enabled ? "Nepali Unicode " + (this.mode === "traditional" ? "Traditional" : "Romanized") + " ON" : "Nepali Unicode OFF"} - Ctrl+Space ON/OFF, Ctrl+Shift+Space mode`,
    );
  }

  private refreshFieldTitles(): void {
    if (
      typeof document === "undefined" ||
      typeof document.querySelectorAll !== "function"
    )
      return;
    document
      .querySelectorAll<HTMLElement>("input, textarea")
      .forEach((field) => {
        if (this.initializedFields.has(field)) this.applyFieldTitle(field);
      });
  }

  public initAll(root?: HTMLElement | Document): void {
    if (this.destroyed) return;
    const scope = root || (typeof document !== "undefined" ? document : null);
    if (!scope) return;
    scope
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input, textarea",
      )
      .forEach((field) => this.initField(field));
  }

  private clearBlurTimer(): void {
    if (this.blurTimer !== null) {
      clearTimeout(this.blurTimer);
      this.blurTimer = null;
    }
  }

  private removeThemeListener(): void {
    if (!this.themeMedia || !this.themeMediaHandler) return;
    const media = this.themeMedia as MediaQueryList & {
      removeListener?: (listener: () => void) => void;
    };
    if (typeof media.removeEventListener === "function")
      media.removeEventListener("change", this.themeMediaHandler);
    else if (typeof media.removeListener === "function")
      media.removeListener(this.themeMediaHandler);
    this.themeMedia = null;
    this.themeMediaHandler = null;
  }

  private syncThemeListener(): void {
    if (
      this.theme !== "auto" ||
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      this.removeThemeListener();
      return;
    }
    if (this.themeMedia) return;
    this.themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
    this.themeMediaHandler = () => {
      if (!this.destroyed && this.theme === "auto") this.refreshUI();
    };
    const media = this.themeMedia as MediaQueryList & {
      addListener?: (listener: () => void) => void;
    };
    if (typeof media.addEventListener === "function")
      media.addEventListener("change", this.themeMediaHandler);
    else if (typeof media.addListener === "function")
      media.addListener(this.themeMediaHandler);
  }

  /**
   * Binds this manager to one field, bypassing the shared global listeners.
   * Useful for React refs and scoped integrations. Returns a detach function.
   */
  public attachField(el: HTMLInputElement | HTMLTextAreaElement): () => void {
    if (this.destroyed) return () => {};
    const existing = this.localCleanups.get(el);
    if (existing) return existing;

    markLocallyManaged(el, this);
    const onKeyDown = (event: Event) => {
      this.handleKeyDown(event as KeyboardEvent);
    };
    const onInput = () => {
      this.convertElement(el, false);
      this.updateSuggestion(el);
    };
    const onFocus = () => {
      this.onFieldFocus(el);
    };
    const onBlur = () => {
      this.onFieldBlur(el);
    };
    const onCompositionStart = () => {
      this.composing = true;
    };
    const onCompositionEnd = () => {
      this.composing = false;
      this.convertElement(el, false);
      this.updateSuggestion(el);
    };
    const onSelectionChange = () => {
      this.updateSuggestion(el);
    };

    el.addEventListener("keydown", onKeyDown, true);
    el.addEventListener("input", onInput, true);
    el.addEventListener("focus", onFocus, true);
    el.addEventListener("blur", onBlur, true);
    el.addEventListener("compositionstart", onCompositionStart, true);
    el.addEventListener("compositionend", onCompositionEnd, true);
    el.addEventListener("select", onSelectionChange, true);
    el.addEventListener("keyup", onSelectionChange, true);
    this.initField(el);

    const cleanup = () => {
      el.removeEventListener("keydown", onKeyDown, true);
      el.removeEventListener("input", onInput, true);
      el.removeEventListener("focus", onFocus, true);
      el.removeEventListener("blur", onBlur, true);
      el.removeEventListener("compositionstart", onCompositionStart, true);
      el.removeEventListener("compositionend", onCompositionEnd, true);
      el.removeEventListener("select", onSelectionChange, true);
      el.removeEventListener("keyup", onSelectionChange, true);
      unmarkLocallyManaged(el, this);
      this.localCleanups.delete(el);
      if (this.activeField === el) this.activeField = null;
    };
    this.localCleanups.set(el, cleanup);
    return cleanup;
  }

  public detachField(el: HTMLInputElement | HTMLTextAreaElement): void {
    this.localCleanups.get(el)?.();
  }

  public destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.clearBlurTimer();
    this.removeThemeListener();
    if (this.globalCleanup) {
      this.globalCleanup();
      this.globalCleanup = null;
    }
    Array.from(this.localCleanups.keys()).forEach((el) =>
      this.detachField(el as HTMLInputElement | HTMLTextAreaElement),
    );
    this.localCleanups.clear();
    this.suggestionUI.destroy();
    this.indicatorUI.destroy();
    this.emitter.clear();
    this.activeField = null;
  }

  private initListeners(bindGlobal: boolean): void {
    if (!bindGlobal) return;
    this.globalCleanup = bindGlobalManager(this);
  }
}

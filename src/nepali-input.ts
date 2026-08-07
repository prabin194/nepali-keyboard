import { shouldSkipField } from './dom/detector';
import { bindCompositionEvents, bindInputFocusBlur, bindKeyAndMouse, bindScrollResizeObserver } from './dom/event-listener';
import { getTraditionalKeyValue } from './engine/traditional';
import { convertText as engineConvertText, getCurrentRomanWordRange, getSuggestions as engineGetSuggestions, transliterateWord as engineTransliterateWord, TransliterationResult, WordRange } from './engine/transliterator';
import { EventCallback, EventEmitter, NepaliInputEvent } from './events/emitter';
import { IndicatorUI } from './ui/indicator';
import { SuggestionUI } from './ui/suggestion';

export type InputMode = 'romanized' | 'traditional';
export type ThemeMode = 'light' | 'dark' | 'auto';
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
  private indicatorUI = new IndicatorUI();
  private suggestionUI = new SuggestionUI();

  public composing = false;
  private inserting = false;
  private activeField: HTMLInputElement | HTMLTextAreaElement | null = null;

  constructor(options: NepaliInputOptions = {}) {
    this.enabled = options.enabled ?? true;
    this.mode = options.mode ?? this.getStoredMode();
    this.autoEnable = options.autoEnable ?? true;
    this.theme = options.theme ?? 'auto';
    this.indicatorClass = options.indicatorClass ?? '';
    this.suggestionClass = options.suggestionClass ?? '';
    this.disabledRoutes = options.disabledRoutes ?? [];
    this.customWords = options.customWords ?? {};
    this.initListeners();
  }

  public configure(options: Partial<NepaliInputOptions>): void {
    if (options.enabled !== undefined) this.enabled = options.enabled;
    if (options.mode !== undefined) this.mode = options.mode;
    if (options.autoEnable !== undefined) this.autoEnable = options.autoEnable;
    if (options.theme !== undefined) this.theme = options.theme;
    if (options.indicatorClass !== undefined) this.indicatorClass = options.indicatorClass;
    if (options.suggestionClass !== undefined) this.suggestionClass = options.suggestionClass;
    if (options.disabledRoutes !== undefined) this.disabledRoutes = options.disabledRoutes;
    if (options.customWords) this.addCustomWords(options.customWords);
    if (this.activeField) this.updateUI(this.activeField);
  }

  public on(event: NepaliInputEvent, callback: EventCallback): () => void { return this.emitter.on(event, callback); }
  public off(event: NepaliInputEvent, callback: EventCallback): void { this.emitter.off(event, callback); }

  private getStoredMode(): InputMode {
    try {
      return (typeof window !== 'undefined' && window.localStorage?.getItem('nepaliInputMode') === 'traditional') ? 'traditional' : 'romanized';
    } catch { return 'romanized'; }
  }

  private storeMode(mode: InputMode): void {
    try { if (typeof window !== 'undefined' && window.localStorage) window.localStorage.setItem('nepaliInputMode', mode); } catch {}
  }

  public isEnabled(): boolean { return this.enabled; }
  public enable(): void { this.enabled = true; this.emitter.emit('toggle', true); if (this.activeField) this.updateUI(this.activeField); }
  public disable(): void { this.enabled = false; this.suggestionUI.hide(); this.emitter.emit('toggle', false); if (this.activeField) this.updateUI(this.activeField); }
  public toggle(): void { this.enabled ? this.disable() : this.enable(); }
  public getMode(): InputMode { return this.mode; }
  public setMode(mode: InputMode): void { this.mode = mode; this.storeMode(mode); this.suggestionUI.hide(); this.emitter.emit('modeChange', mode); if (this.activeField) this.updateUI(this.activeField); }
  public toggleMode(): void { this.setMode(this.mode === 'romanized' ? 'traditional' : 'romanized'); }
  public addCustomWords(words: Record<string, string>): void { this.customWords = { ...this.customWords, ...words }; }
  public transliterateWord(word: string): string { return engineTransliterateWord(word, this.customWords); }

  public convertText(value: string, caretPosition = value.length, forceFinalWord = true): TransliterationResult {
    const result = engineConvertText(value, caretPosition, forceFinalWord, this.customWords);
    result.conversions.forEach(({ original, converted }) => this.emitter.emit('transliterate', original, converted));
    return result;
  }

  public getCurrentRomanWordRange(el: HTMLInputElement | HTMLTextAreaElement): WordRange {
    const caret = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
    return getCurrentRomanWordRange(el.value || '', caret);
  }

  public getSuggestions(word: string): string[] { return engineGetSuggestions(word, this.customWords); }
  public shouldSkip(el: HTMLElement | null): boolean { return shouldSkipField(el, this.autoEnable, this.disabledRoutes); }

  public convertElement(el: HTMLInputElement | HTMLTextAreaElement, forceFinalWord = false): void {
    if (this.shouldSkip(el) || !this.enabled || this.mode !== 'romanized' || this.composing || this.inserting) return;
    const originalValue = el.value;
    const caret = typeof el.selectionStart === 'number' ? el.selectionStart : originalValue.length;
    const converted = this.convertText(originalValue, caret, forceFinalWord);

    if (converted.value !== originalValue) {
      this.inserting = true;
      el.value = converted.value;
      if (typeof el.setSelectionRange === 'function') el.setSelectionRange(converted.caret, converted.caret);
      this.inserting = false;
      this.dispatchChange(el);
    }
  }

  private dispatchChange(el: HTMLElement): void {
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private insertTextAtCursor(el: HTMLInputElement | HTMLTextAreaElement, text: string): void {
    this.inserting = true;
    let success = false;
    try {
      if (typeof document !== 'undefined' && typeof document.queryCommandSupported === 'function' && document.queryCommandSupported('insertText')) {
        el.focus();
        success = document.execCommand('insertText', false, text);
      }
    } catch { success = false; }

    if (!success) {
      const start = typeof el.selectionStart === 'number' ? el.selectionStart : el.value.length;
      const end = typeof el.selectionEnd === 'number' ? el.selectionEnd : start;
      el.value = el.value.slice(0, start) + text + el.value.slice(end);
      if (typeof el.setSelectionRange === 'function') el.setSelectionRange(start + text.length, start + text.length);
    }
    this.inserting = false;
  }

  public handleKeyDown(event: KeyboardEvent): boolean {
    if (event.ctrlKey && event.shiftKey && !event.altKey && (event.code === 'Space' || event.keyCode === 32)) {
      this.toggleMode(); event.preventDefault(); return true;
    }
    if (event.ctrlKey && !event.shiftKey && !event.altKey && (event.code === 'Space' || event.keyCode === 32)) {
      this.toggle(); event.preventDefault(); return true;
    }
    if ((event.key === 'Enter' || event.key === 'Tab') && this.suggestionUI.getValue() && this.acceptSuggestion()) {
      event.preventDefault(); return true;
    }
    return this.handlePrintableKey(event);
  }

  private handlePrintableKey(event: KeyboardEvent): boolean {
    const el = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (!el || this.shouldSkip(el) || !this.enabled || this.composing || event.ctrlKey || event.metaKey || event.altKey) return false;
    if (typeof event.key !== 'string' || event.key.length !== 1 || !/^[\x20-\x7E]$/.test(event.key)) return false;

    event.preventDefault();
    if (this.mode === 'traditional') {
      this.insertTextAtCursor(el, getTraditionalKeyValue(event.key));
      this.suggestionUI.hide();
    } else {
      this.insertTextAtCursor(el, event.key);
      this.convertElement(el, !/[A-Za-z]/.test(event.key));
      this.updateSuggestion(el);
    }
    return true;
  }

  public acceptSuggestion(): boolean {
    const el = this.suggestionUI.getTarget();
    const value = this.suggestionUI.getValue();
    if (!el || !value) return false;

    const range = this.getCurrentRomanWordRange(el);
    if (!range.word) { this.suggestionUI.hide(); return false; }

    this.inserting = true;
    el.value = el.value.slice(0, range.start) + value + el.value.slice(range.end);
    if (typeof el.setSelectionRange === 'function') el.setSelectionRange(range.start + value.length, range.start + value.length);
    this.inserting = false;
    this.dispatchChange(el);
    this.suggestionUI.hide();
    return true;
  }

  public updateSuggestion(el: HTMLInputElement | HTMLTextAreaElement): void {
    if (this.shouldSkip(el) || !this.enabled || this.mode !== 'romanized') {
      this.suggestionUI.hide(); return;
    }
    const range = this.getCurrentRomanWordRange(el);
    this.suggestionUI.show(el, range.word, this.getSuggestions(range.word), this.theme, this.suggestionClass);
  }

  public updateUI(el: HTMLInputElement | HTMLTextAreaElement): void {
    if (this.shouldSkip(el)) {
      this.indicatorUI.hide(); this.suggestionUI.hide(); return;
    }
    this.indicatorUI.show(el, this.enabled, this.mode, this.theme, this.indicatorClass);
    this.updateSuggestion(el);
  }

  public refreshUI(): void { if (this.activeField) this.updateUI(this.activeField); }
  public onFieldFocus(target: HTMLInputElement | HTMLTextAreaElement): void {
    this.initField(target);
    if (!this.shouldSkip(target)) this.activeField = target;
    this.updateUI(target);
  }

  public onFieldBlur(target: HTMLInputElement | HTMLTextAreaElement): void {
    this.convertElement(target, true);
    this.indicatorUI.hide();
    if (this.activeField === target) this.activeField = null;
    setTimeout(() => this.suggestionUI.hide(), 120);
  }

  public initField(el: HTMLElement): void {
    if (this.shouldSkip(el)) return;
    el.setAttribute('title', `${this.enabled ? 'Nepali Unicode ' + (this.mode === 'traditional' ? 'Traditional' : 'Romanized') + ' ON' : 'Nepali Unicode OFF'} - Ctrl+Space ON/OFF, Ctrl+Shift+Space mode`);
    el.dataset.nepaliInputReady = '1';
  }

  public initAll(root?: HTMLElement | Document): void {
    const scope = root || document;
    scope.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((field) => this.initField(field));
  }

  private initListeners(): void {
    bindCompositionEvents(this);
    bindInputFocusBlur(this);
    bindKeyAndMouse(this);
    bindScrollResizeObserver(this);
  }
}

export const nepaliInput = new NepaliInputManager();
if (typeof window !== 'undefined') {
  (window as unknown as { NepaliInput: NepaliInputManager }).NepaliInput = nepaliInput;
}
export default nepaliInput;

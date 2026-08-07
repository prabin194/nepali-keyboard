interface WordRange {
    start: number;
    end: number;
    word: string;
}
interface TransliterationResult {
    value: string;
    caret: number;
    conversions: Array<{
        original: string;
        converted: string;
    }>;
}

type NepaliInputEvent = 'transliterate' | 'modeChange' | 'toggle';
type EventCallback = (...args: unknown[]) => void;

type InputMode = 'romanized' | 'traditional';
type ThemeMode = 'light' | 'dark' | 'auto';

interface NepaliInputOptions {
    enabled?: boolean;
    mode?: InputMode;
    autoEnable?: boolean;
    theme?: ThemeMode;
    indicatorClass?: string;
    suggestionClass?: string;
    disabledRoutes?: (string | RegExp)[];
    customWords?: Record<string, string>;
}
declare class NepaliInputManager {
    private enabled;
    private mode;
    private autoEnable;
    private theme;
    private indicatorClass;
    private suggestionClass;
    private disabledRoutes;
    private customWords;
    private emitter;
    private indicatorUI;
    private suggestionUI;
    composing: boolean;
    private inserting;
    private activeField;
    constructor(options?: NepaliInputOptions);
    configure(options: Partial<NepaliInputOptions>): void;
    on(event: NepaliInputEvent, callback: EventCallback): () => void;
    off(event: NepaliInputEvent, callback: EventCallback): void;
    private getStoredMode;
    private storeMode;
    isEnabled(): boolean;
    enable(): void;
    disable(): void;
    toggle(): void;
    getMode(): InputMode;
    setMode(mode: InputMode): void;
    toggleMode(): void;
    addCustomWords(words: Record<string, string>): void;
    transliterateWord(word: string): string;
    convertText(value: string, caretPosition?: number, forceFinalWord?: boolean): TransliterationResult;
    getCurrentRomanWordRange(el: HTMLInputElement | HTMLTextAreaElement): WordRange;
    getSuggestions(word: string): string[];
    shouldSkip(el: HTMLElement | null): boolean;
    convertElement(el: HTMLInputElement | HTMLTextAreaElement, forceFinalWord?: boolean): void;
    private dispatchChange;
    private insertTextAtCursor;
    handleKeyDown(event: KeyboardEvent): boolean;
    private handlePrintableKey;
    acceptSuggestion(): boolean;
    updateSuggestion(el: HTMLInputElement | HTMLTextAreaElement): void;
    updateUI(el: HTMLInputElement | HTMLTextAreaElement): void;
    refreshUI(): void;
    onFieldFocus(target: HTMLInputElement | HTMLTextAreaElement): void;
    onFieldBlur(target: HTMLInputElement | HTMLTextAreaElement): void;
    initField(el: HTMLElement): void;
    initAll(root?: HTMLElement | Document): void;
    private initListeners;
}
declare const nepaliInput: NepaliInputManager;

export { type InputMode as I, NepaliInputManager as N, type TransliterationResult as T, type WordRange as W, type NepaliInputOptions as a, nepaliInput as n };

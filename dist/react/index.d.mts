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

type NepaliInputEvent = "transliterate" | "modeChange" | "toggle";
type EventCallback = (...args: unknown[]) => void;

type InputMode = "romanized" | "traditional";
type ThemeMode = "light" | "dark" | "auto";

interface NepaliInputOptions {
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
    private destroyed;
    private activeField;
    private globalCleanup;
    private localCleanups;
    private blurTimer;
    private themeMedia;
    private themeMediaHandler;
    private initializedFields;
    constructor(options?: NepaliInputOptions);
    isDestroyed(): boolean;
    configure(options: Partial<NepaliInputOptions>, resetMissing?: boolean): void;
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
    getCustomWords(): Record<string, string>;
    addCustomWords(words: Record<string, string>): void;
    setCustomWords(words: Record<string, string>): void;
    removeCustomWords(words: string | string[]): void;
    transliterateWord(word: string): string;
    convertText(value: string, caretPosition?: number, forceFinalWord?: boolean): TransliterationResult;
    getCurrentRomanWordRange(el: HTMLInputElement | HTMLTextAreaElement): WordRange;
    getSuggestions(word: string): string[];
    shouldSkip(el: HTMLElement | null): boolean;
    convertElement(el: HTMLInputElement | HTMLTextAreaElement, forceFinalWord?: boolean): void;
    private applyValue;
    private dispatchInput;
    private dispatchChange;
    private insertTextAtCursor;
    private isKnownNepaliWord;
    private looksLikeUrlOrFileToken;
    private shouldKeepLiteralPeriod;
    private shouldSkipTokenConversion;
    private getTokenBeforeCaret;
    private insertRomanizedPeriod;
    private convertWordBeforeCaret;
    handleKeyDown(event: KeyboardEvent): boolean;
    private handlePrintableKey;
    acceptSuggestion(valueOverride?: string): boolean;
    updateSuggestion(el: HTMLInputElement | HTMLTextAreaElement): void;
    handleSelectionChange(): void;
    updateUI(el: HTMLInputElement | HTMLTextAreaElement): void;
    refreshUI(): void;
    onFieldFocus(target: HTMLInputElement | HTMLTextAreaElement): void;
    onFieldBlur(target: HTMLInputElement | HTMLTextAreaElement): void;
    initField(el: HTMLElement): void;
    private applyFieldTitle;
    private refreshFieldTitles;
    initAll(root?: HTMLElement | Document): void;
    private clearBlurTimer;
    private removeThemeListener;
    private syncThemeListener;
    /**
     * Binds this manager to one field, bypassing the shared global listeners.
     * Useful for React refs and scoped integrations. Returns a detach function.
     */
    attachField(el: HTMLInputElement | HTMLTextAreaElement): () => void;
    detachField(el: HTMLInputElement | HTMLTextAreaElement): void;
    destroy(): void;
    private initListeners;
}

type UseNepaliInputOptions = Omit<NepaliInputOptions, "bindGlobal">;
declare function useNepaliInput<T extends HTMLInputElement | HTMLTextAreaElement = HTMLInputElement>(options?: UseNepaliInputOptions): {
    ref: (node: T | null) => void;
    enabled: boolean;
    mode: InputMode;
    toggle: () => void;
    toggleMode: () => void;
    setMode: (newMode: InputMode) => void;
    manager: NepaliInputManager;
};

export { type UseNepaliInputOptions, useNepaliInput as default, useNepaliInput };

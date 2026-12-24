import { escapeHtml, getFieldRect, isDarkMode } from "../dom/positioner";
import type { ThemeMode } from "../nepali-input";

let suggestionUiCounter = 0;

export class SuggestionUI {
  private element: HTMLElement | null = null;
  private targetEl: HTMLInputElement | HTMLTextAreaElement | null = null;
  private selectedValue = "";
  private suggestions: string[] = [];
  private selectedIndex = 0;
  private word = "";
  private dark = false;
  private readonly idPrefix = `nepali-suggestion-${++suggestionUiCounter}`;

  constructor(private readonly onSelect: (value: string) => void = () => {}) {}

  private ensureElement(theme: ThemeMode, customClass: string): HTMLElement {
    this.dark = isDarkMode(theme);
    if (!this.element) {
      const suggestion = document.createElement("div");
      suggestion.setAttribute("role", "listbox");
      suggestion.setAttribute(
        "aria-label",
        "Nepali transliteration suggestions",
      );
      suggestion.addEventListener("mousedown", (event) => {
        const target = (event as MouseEvent).target as HTMLElement | null;
        const option = target?.closest?.("[data-nepali-suggestion]") || target;
        const value = option?.getAttribute?.("data-nepali-suggestion");
        if (value) {
          event.preventDefault();
          this.onSelect(value);
        }
      });
      document.body.appendChild(suggestion);
      this.element = suggestion;
    }

    const suggestion = this.element;
    const dark = this.dark;
    suggestion.className = `nepali-input-suggestion ${customClass}`.trim();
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
      "max-width:260px",
    ].join(";");
    return suggestion;
  }

  public getTarget(): HTMLInputElement | HTMLTextAreaElement | null {
    return this.targetEl;
  }

  public getValue(): string {
    return this.selectedValue;
  }

  public isVisible(): boolean {
    return Boolean(
      this.element &&
      this.element.style.display !== "none" &&
      this.suggestions.length,
    );
  }

  public getSelectedIndex(): number {
    return this.selectedIndex;
  }

  public moveSelection(delta: number): void {
    if (!this.suggestions.length) return;
    const count = this.suggestions.length;
    this.selectedIndex =
      (((this.selectedIndex + delta) % count) + count) % count;
    this.selectedValue = this.suggestions[this.selectedIndex];
    this.render();
  }

  private render(): void {
    if (!this.element) return;
    const dark = this.dark;
    const baseButtonStyle = dark
      ? "border:0;background:#334155;color:#38bdf8;padding:2px 6px;margin:0 3px 0 0;border-radius:3px;cursor:pointer;"
      : "border:0;background:#edf5ff;color:#1f5f99;padding:2px 6px;margin:0 3px 0 0;border-radius:3px;cursor:pointer;";
    const selectedButtonStyle = `${baseButtonStyle}${dark ? "outline:2px solid #38bdf8;" : "outline:2px solid #0284c7;"}`;

    const buttons = this.suggestions
      .map((suggestion, index) => {
        const selected = index === this.selectedIndex;
        return `<button type="button" role="option" id="${this.idPrefix}-${index}" aria-selected="${selected ? "true" : "false"}" data-nepali-suggestion="${escapeHtml(suggestion)}" style="${selected ? selectedButtonStyle : baseButtonStyle}">${escapeHtml(suggestion)}</button>`;
      })
      .join("");

    this.element.innerHTML = `<b>${escapeHtml(this.word)}</b> &rarr; ${buttons}<span style="color:#94a3b8;margin-left:3px;">↑/↓ Enter/Tab</span>`;
    this.element.setAttribute(
      "aria-activedescendant",
      `${this.idPrefix}-${this.selectedIndex}`,
    );
  }

  public show(
    el: HTMLInputElement | HTMLTextAreaElement,
    word: string,
    suggestions: string[],
    theme: ThemeMode,
    customClass: string,
  ): void {
    if (!suggestions.length) {
      this.hide();
      return;
    }

    this.targetEl = el;
    this.word = word;
    this.suggestions = suggestions.slice(0, 3);
    this.selectedIndex = 0;
    this.selectedValue = this.suggestions[0];

    const popup = this.ensureElement(theme, customClass);
    const rect = getFieldRect(el);

    this.render();
    popup.style.left = `${rect.left}px`;
    popup.style.top = `${rect.bottom + 3}px`;
    popup.style.display = "block";
  }

  public hide(): void {
    this.targetEl = null;
    this.selectedValue = "";
    this.suggestions = [];
    this.selectedIndex = 0;
    this.word = "";
    if (this.element) {
      this.element.style.display = "none";
    }
  }

  public destroy(): void {
    this.hide();
    this.element?.remove();
    this.element = null;
  }
}

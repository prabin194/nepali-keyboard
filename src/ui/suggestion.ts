import { escapeHtml, getFieldRect, isDarkMode } from '../dom/positioner';
import type { ThemeMode } from '../nepali-input';

export class SuggestionUI {
  private element: HTMLElement | null = null;
  private targetEl: HTMLInputElement | HTMLTextAreaElement | null = null;
  private selectedValue: string = '';

  private ensureElement(theme: ThemeMode, customClass: string): HTMLElement {
    if (this.element) return this.element;

    const dark = isDarkMode(theme);
    const suggestion = document.createElement('div');
    suggestion.className = `nepali-input-suggestion ${customClass}`.trim();
    suggestion.setAttribute('role', 'listbox');
    suggestion.setAttribute('aria-label', 'Nepali transliteration suggestions');
    suggestion.style.cssText = [
      'position:absolute',
      'z-index:99998',
      'display:none',
      dark ? 'background:#1e293b' : 'background:#fff',
      dark ? 'color:#f8fafc' : 'color:#2c3e50',
      'font-size:12px',
      'line-height:1.35',
      'padding:5px 6px',
      dark ? 'border:1px solid #334155' : 'border:1px solid #b9c4cf',
      'border-radius:4px',
      'box-shadow:0 2px 8px rgba(0,0,0,.18)',
      'max-width:260px'
    ].join(';');

    document.body.appendChild(suggestion);
    this.element = suggestion;
    return suggestion;
  }

  public getTarget(): HTMLInputElement | HTMLTextAreaElement | null {
    return this.targetEl;
  }

  public getValue(): string {
    return this.selectedValue;
  }

  public show(
    el: HTMLInputElement | HTMLTextAreaElement,
    word: string,
    suggestions: string[],
    theme: ThemeMode,
    customClass: string
  ): void {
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

    const btnStyle = dark
      ? 'border:0;background:#334155;color:#38bdf8;padding:2px 6px;border-radius:3px;cursor:pointer;'
      : 'border:0;background:#edf5ff;color:#1f5f99;padding:2px 6px;border-radius:3px;cursor:pointer;';

    popup.innerHTML = `<b>${safeWord}</b> &rarr; <button type="button" data-nepali-suggestion="1" style="${btnStyle}">${safeSuggestion}</button><span style="color:#94a3b8;margin-left:6px;">Enter/Tab</span>`;
    popup.style.left = `${rect.left}px`;
    popup.style.top = `${rect.bottom + 3}px`;
    popup.style.display = 'block';
  }

  public hide(): void {
    this.targetEl = null;
    this.selectedValue = '';
    if (this.element) {
      this.element.style.display = 'none';
    }
  }
}

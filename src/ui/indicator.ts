import { getFieldRect, isDarkMode } from '../dom/positioner';
import type { InputMode, ThemeMode } from '../nepali-input';

export class IndicatorUI {
  private element: HTMLElement | null = null;

  private ensureElement(theme: ThemeMode, customClass: string): HTMLElement {
    if (this.element) return this.element;

    const dark = isDarkMode(theme);
    const indicator = document.createElement('span');
    indicator.className = `nepali-input-indicator ${customClass}`.trim();
    indicator.setAttribute('role', 'status');
    indicator.setAttribute('aria-live', 'polite');
    indicator.style.cssText = [
      'position:absolute',
      'z-index:99999',
      'display:none',
      dark ? 'background:#0f172a' : 'background:#34495e',
      'color:#fff',
      'font-size:11px',
      'line-height:1',
      'padding:4px 6px',
      'border-radius:3px',
      'box-shadow:0 2px 6px rgba(0,0,0,.2)',
      'cursor:pointer'
    ].join(';');

    document.body.appendChild(indicator);
    this.element = indicator;
    return indicator;
  }

  public show(
    el: HTMLInputElement | HTMLTextAreaElement,
    enabled: boolean,
    mode: InputMode,
    theme: ThemeMode,
    customClass: string
  ): void {
    const indicator = this.ensureElement(theme, customClass);
    const rect = getFieldRect(el);
    const modeLabel = mode === 'traditional' ? 'Traditional' : 'Romanized';

    indicator.title = 'Click or press Ctrl+Shift+Space to switch Romanized/Traditional mode';
    indicator.textContent = enabled
      ? `नेपाली ${modeLabel} (click switch)`
      : 'नेपाली OFF (Ctrl+Space)';
    indicator.style.left = `${rect.left}px`;
    indicator.style.top = `${rect.top - 24}px`;
    indicator.style.display = 'inline-block';
  }

  public hide(): void {
    if (this.element) {
      this.element.style.display = 'none';
    }
  }
}

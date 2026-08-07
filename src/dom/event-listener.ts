import type { NepaliInputManager } from '../nepali-input';

export function bindCompositionEvents(manager: NepaliInputManager): void {
  if (typeof document === 'undefined') return;

  document.addEventListener('compositionstart', () => {
    manager.composing = true;
  }, true);

  document.addEventListener('compositionend', (event) => {
    manager.composing = false;
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (target) {
      manager.convertElement(target, false);
    }
  }, true);
}

export function bindInputFocusBlur(manager: NepaliInputManager): void {
  if (typeof document === 'undefined') return;

  document.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (target) manager.convertElement(target, false);
  }, true);

  document.addEventListener('focus', (event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
      manager.onFieldFocus(target);
    }
  }, true);

  document.addEventListener('blur', (event) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (target) manager.onFieldBlur(target);
  }, true);
}

export function bindKeyAndMouse(manager: NepaliInputManager): void {
  if (typeof document === 'undefined') return;

  document.addEventListener('keydown', (event) => manager.handleKeyDown(event), true);

  document.addEventListener('mousedown', (event) => {
    const target = event.target as HTMLElement;
    if (target?.className?.includes?.('nepali-input-indicator')) {
      event.preventDefault();
      manager.toggleMode();
    } else if (target?.getAttribute?.('data-nepali-suggestion') === '1') {
      event.preventDefault();
      manager.acceptSuggestion();
    }
  }, true);
}

export function bindScrollResizeObserver(manager: NepaliInputManager): void {
  if (typeof window === 'undefined') return;

  window.addEventListener('scroll', () => manager.refreshUI(), { passive: true, capture: true });
  window.addEventListener('resize', () => manager.refreshUI(), { passive: true });

  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            const el = node as HTMLElement;
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
              manager.initField(el);
            } else if (typeof el.querySelectorAll === 'function') {
              manager.initAll(el);
            }
          }
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => manager.initAll());
    } else {
      manager.initAll();
    }
  }
}

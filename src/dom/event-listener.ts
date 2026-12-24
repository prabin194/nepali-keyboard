import type { NepaliInputManager } from "../nepali-input";

const globalManagers = new Set<NepaliInputManager>();
const localTokens = new WeakMap<Element, Set<unknown>>();
const globalFieldOwners = new WeakMap<Element, NepaliInputManager>();
let teardownGlobal: (() => void) | null = null;

export function markLocallyManaged(el: Element, token: unknown = el): void {
  let tokens = localTokens.get(el);
  if (!tokens) {
    tokens = new Set();
    localTokens.set(el, tokens);
  }
  tokens.add(token);
}

export function unmarkLocallyManaged(el: Element, token: unknown = el): void {
  const tokens = localTokens.get(el);
  if (!tokens) return;
  tokens.delete(token);
  if (tokens.size === 0) localTokens.delete(el);
}

function isLocallyManaged(target: EventTarget | null): boolean {
  return (
    typeof Element !== "undefined" &&
    target instanceof Element &&
    localTokens.has(target)
  );
}

function activeGlobalOwner(el: Element): NepaliInputManager | null {
  const owner = globalFieldOwners.get(el);
  if (!owner) return null;
  if (owner.isDestroyed() || !globalManagers.has(owner)) {
    globalFieldOwners.delete(el);
    return null;
  }
  return owner;
}

function claimGlobalOwner(el: Element): NepaliInputManager | null {
  const existing = activeGlobalOwner(el);
  if (existing) return existing;
  for (const manager of globalManagers) {
    if (!manager.shouldSkip(el as HTMLElement)) {
      globalFieldOwners.set(el, manager);
      return manager;
    }
  }
  return null;
}

function forEachManager(fn: (manager: NepaliInputManager) => void): void {
  globalManagers.forEach(fn);
}

function installGlobalListeners(): () => void {
  if (typeof document === "undefined") return () => {};

  const onCompositionStart = () => {
    forEachManager((manager) => {
      manager.composing = true;
    });
  };

  const onCompositionEnd = (event: CompositionEvent) => {
    const target = event.target as
      HTMLInputElement | HTMLTextAreaElement | null;
    forEachManager((manager) => {
      manager.composing = false;
    });
    if (!target || isLocallyManaged(target)) return;
    const owner = activeGlobalOwner(target) || claimGlobalOwner(target);
    if (owner) {
      owner.convertElement(target, false);
      owner.updateSuggestion(target);
    }
  };

  const onInput = (event: Event) => {
    const target = event.target as
      HTMLInputElement | HTMLTextAreaElement | null;
    if (!target || isLocallyManaged(target)) return;
    const owner = activeGlobalOwner(target) || claimGlobalOwner(target);
    if (!owner) return;
    owner.convertElement(target, false);
    owner.updateSuggestion(target);
  };

  const onFocus = (event: FocusEvent) => {
    const target = event.target as
      HTMLInputElement | HTMLTextAreaElement | null;
    if (!target || isLocallyManaged(target)) return;
    if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
      const owner = claimGlobalOwner(target);
      if (owner) owner.onFieldFocus(target);
    }
  };

  const onBlur = (event: FocusEvent) => {
    const target = event.target as
      HTMLInputElement | HTMLTextAreaElement | null;
    if (!target || isLocallyManaged(target)) return;
    const owner = activeGlobalOwner(target);
    if (owner) {
      owner.onFieldBlur(target);
      globalFieldOwners.delete(target);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const target = event.target as Element | null;
    if (isLocallyManaged(target)) return;
    if (target && typeof (target as HTMLElement).tagName === "string") {
      const tagName = (target as HTMLElement).tagName;
      if (tagName === "INPUT" || tagName === "TEXTAREA") {
        const owner = activeGlobalOwner(target) || claimGlobalOwner(target);
        if (owner && owner.handleKeyDown(event)) return;
      }
    }
    for (const manager of globalManagers) {
      if (manager.handleKeyDown(event)) break;
    }
  };

  const onMouseDown = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    // UI elements owned by a manager handle their own mousedown so scoped/React
    // managers work without global listeners and clicks are not handled twice.
    if (
      target &&
      typeof target.closest === "function" &&
      target.closest(".nepali-input-indicator, .nepali-input-suggestion")
    ) {
      return;
    }
    if (target?.className?.includes?.("nepali-input-indicator")) {
      event.preventDefault();
      for (const manager of globalManagers) {
        manager.toggleMode();
        break;
      }
    } else {
      const suggestion = target?.getAttribute?.("data-nepali-suggestion");
      if (suggestion) {
        event.preventDefault();
        for (const manager of globalManagers) {
          if (manager.acceptSuggestion(suggestion)) break;
        }
      }
    }
  };

  const onSelectionChange = () => {
    forEachManager((manager) => manager.handleSelectionChange());
  };

  const onScrollOrResize = () => {
    forEachManager((manager) => manager.refreshUI());
  };

  document.addEventListener("compositionstart", onCompositionStart, true);
  document.addEventListener("compositionend", onCompositionEnd, true);
  document.addEventListener("input", onInput, true);
  document.addEventListener("focus", onFocus, true);
  document.addEventListener("blur", onBlur, true);
  document.addEventListener("keydown", onKeyDown, true);
  document.addEventListener("mousedown", onMouseDown, true);
  document.addEventListener("selectionchange", onSelectionChange);

  window.addEventListener("scroll", onScrollOrResize, {
    passive: true,
    capture: true,
  });
  window.addEventListener("resize", onScrollOrResize, { passive: true });

  const observer =
    typeof MutationObserver !== "undefined"
      ? new MutationObserver((mutations) => {
          mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
              if (node.nodeType !== 1) return;
              const el = node as HTMLElement;
              if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                forEachManager((manager) => manager.initField(el));
              } else if (typeof el.querySelectorAll === "function") {
                forEachManager((manager) => manager.initAll(el));
              }
            });
          });
        })
      : null;
  if (observer)
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });

  const onDomReady = () => {
    forEachManager((manager) => manager.initAll());
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onDomReady);
  } else {
    onDomReady();
  }

  return () => {
    document.removeEventListener("compositionstart", onCompositionStart, true);
    document.removeEventListener("compositionend", onCompositionEnd, true);
    document.removeEventListener("input", onInput, true);
    document.removeEventListener("focus", onFocus, true);
    document.removeEventListener("blur", onBlur, true);
    document.removeEventListener("keydown", onKeyDown, true);
    document.removeEventListener("mousedown", onMouseDown, true);
    document.removeEventListener("selectionchange", onSelectionChange);
    window.removeEventListener("scroll", onScrollOrResize, true);
    window.removeEventListener("resize", onScrollOrResize);
    document.removeEventListener("DOMContentLoaded", onDomReady);
    if (observer) observer.disconnect();
  };
}

/**
 * Registers a manager with the single shared set of global document listeners.
 * The returned function unregisters it and removes the listeners when none remain.
 */
export function bindGlobalManager(manager: NepaliInputManager): () => void {
  if (typeof document === "undefined" || typeof window === "undefined")
    return () => {};
  globalManagers.add(manager);
  if (!teardownGlobal) teardownGlobal = installGlobalListeners();
  else if (document.readyState !== "loading") manager.initAll();
  return () => {
    globalManagers.delete(manager);
    if (globalManagers.size === 0 && teardownGlobal) {
      teardownGlobal();
      teardownGlobal = null;
    }
  };
}

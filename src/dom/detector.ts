const DEVANAGARI_RE = /[\u0900-\u097F]/;
const CONTEXT_TAGS = new Set(["LABEL", "P", "TD", "TH", "TR", "LI"]);
const SKIP_PARTS = [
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
  "lng",
];

export function isDisabledRoute(
  disabledRoutes: (string | RegExp)[] = [],
): boolean {
  if (typeof window === "undefined" || !window.location) return false;
  const pathname = window.location.pathname || "";
  return disabledRoutes.some((pattern) => {
    if (typeof pattern === "string") return pathname.includes(pattern);
    // Strip stateful flags so repeated `.test()` calls cannot alternate matches.
    const flags = pattern.flags.replace(/[gy]/g, "");
    return new RegExp(pattern.source, flags).test(pathname);
  });
}

export function hasClass(el: HTMLElement | null, className: string): boolean {
  return !!el?.classList?.contains(className);
}

export function getFieldName(el: HTMLElement): string {
  return (el.getAttribute("name") || el.getAttribute("id") || "").toLowerCase();
}

export function isExplicitNepaliField(el: HTMLElement): boolean {
  return hasClass(el, "nepali-unicode") && el.dataset.nepaliInputAuto !== "1";
}

export function isExplicitEnglishOnlyField(el: HTMLElement): boolean {
  return (
    hasClass(el, "english-input") ||
    hasClass(el, "english-form") ||
    hasClass(el, "unemployment-english-only")
  );
}

export function isInsideEnglishContext(el: HTMLElement): boolean {
  if (
    /(^|[_-])english($|[_-])|_en$|(^|[_-])en($|[_-])/.test(getFieldName(el))
  ) {
    return true;
  }

  let node: HTMLElement | null = el;
  while (node && node !== document.documentElement) {
    if (isExplicitEnglishOnlyField(node) || hasClass(node, "eng")) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

export function isRawBlockedField(el: HTMLElement): boolean {
  const tagName = el.tagName.toLowerCase();
  const type = (el.getAttribute("type") || "").toLowerCase();
  const blocked = [
    "email",
    "number",
    "date",
    "password",
    "hidden",
    "file",
    "radio",
    "checkbox",
    "tel",
    "url",
  ];
  const inputEl = el as HTMLInputElement;

  return (
    isExplicitEnglishOnlyField(el) ||
    blocked.includes(type) ||
    tagName === "select" ||
    tagName === "option" ||
    el.isContentEditable ||
    inputEl.readOnly ||
    inputEl.disabled
  );
}

export function hasDevanagari(text: string | null | undefined): boolean {
  return DEVANAGARI_RE.test(String(text || ""));
}

export function isNepaliTextContext(el: HTMLElement): boolean {
  if (
    hasDevanagari(el.getAttribute("placeholder")) ||
    hasDevanagari(el.getAttribute("title"))
  ) {
    return true;
  }

  let node: HTMLElement | null = el;
  let depth = 0;

  while (node && node !== document.documentElement && depth < 8) {
    const tagName = node.tagName.toUpperCase();
    if (
      (CONTEXT_TAGS.has(tagName) ||
        hasClass(node, "form-group") ||
        hasClass(node, "row")) &&
      hasDevanagari(node.textContent)
    ) {
      return true;
    }
    if (tagName === "FORM") break;
    node = node.parentElement;
    depth++;
  }

  return false;
}

export function isSkippedFieldName(el: HTMLElement): boolean {
  const fieldName = getFieldName(el);
  return SKIP_PARTS.some((part) => fieldName.includes(part));
}

export function shouldAutoEnableNepali(
  el: HTMLElement,
  autoEnable = true,
  disabledRoutes: (string | RegExp)[] = [],
): boolean {
  if (!autoEnable || isDisabledRoute(disabledRoutes) || isRawBlockedField(el))
    return false;
  if (hasClass(el, "nepali-unicode") || isInsideEnglishContext(el))
    return false;

  const tagName = el.tagName.toLowerCase();
  if (tagName !== "input" && tagName !== "textarea") return false;
  if (isSkippedFieldName(el)) return false;

  return isNepaliTextContext(el);
}

export function shouldSkipField(
  el: HTMLElement | null,
  autoEnable = true,
  disabledRoutes: (string | RegExp)[] = [],
): boolean {
  if (!el || isDisabledRoute(disabledRoutes)) return true;

  if (shouldAutoEnableNepali(el, autoEnable, disabledRoutes)) {
    el.classList.add("nepali-unicode");
    el.dataset.nepaliInputAuto = "1";
  }

  return (
    isRawBlockedField(el) ||
    isExplicitEnglishOnlyField(el) ||
    (!isExplicitNepaliField(el) && isInsideEnglishContext(el)) ||
    !hasClass(el, "nepali-unicode")
  );
}

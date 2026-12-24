export function escapeHtml(value: string): string {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function isDarkMode(theme: "light" | "dark" | "auto"): boolean {
  if (theme === "dark") return true;
  if (theme === "light") return false;
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return false;
}

export function getFieldRect(el: HTMLElement): {
  left: number;
  top: number;
  bottom: number;
} {
  const rect = el.getBoundingClientRect();
  return {
    left: window.pageXOffset + rect.left,
    top: window.pageYOffset + rect.top,
    bottom: window.pageYOffset + rect.bottom,
  };
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement;

/**
 * Assigns a field value through the prototype setter so framework value trackers
 * (notably React's controlled input tracker) observe the change and emit onChange.
 */
export function setNativeValue(el: FieldElement, value: string): void {
  if (
    typeof HTMLInputElement !== "undefined" &&
    el instanceof HTMLInputElement
  ) {
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )?.set;
    if (setter) {
      setter.call(el, value);
      return;
    }
  }
  if (
    typeof HTMLTextAreaElement !== "undefined" &&
    el instanceof HTMLTextAreaElement
  ) {
    const setter = Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      "value",
    )?.set;
    if (setter) {
      setter.call(el, value);
      return;
    }
  }
  el.value = value;
}

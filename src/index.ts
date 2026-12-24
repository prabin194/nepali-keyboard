import { NepaliInputManager } from "./nepali-input";
import preetiToUnicode from "./preeti";
import convertToUnicode from "./unicode";

let singleton: NepaliInputManager | null = null;
const boundMethods = new Map<PropertyKey, (...args: unknown[]) => unknown>();

function getSingleton(): NepaliInputManager {
  if (!singleton) {
    singleton = new NepaliInputManager();
    if (typeof window !== "undefined") {
      (window as unknown as { NepaliInput: NepaliInputManager }).NepaliInput =
        singleton;
    }
  }
  return singleton;
}

/**
 * Default manager instance. It is created lazily on first property access so importing
 * converter-only APIs (or the React subpath) does not install global listeners.
 * Classic `<script>` usage still auto-binds immediately to preserve drop-in behavior.
 */
const lazySingleton = new Proxy(
  Object.create(NepaliInputManager.prototype) as NepaliInputManager,
  {
    get(_target, property) {
      const manager = getSingleton();
      const value = Reflect.get(manager, property, manager);
      if (typeof value !== "function") return value;
      let bound = boundMethods.get(property);
      if (!bound) {
        const fn = value as (...args: unknown[]) => unknown;
        bound = fn.bind(manager) as (...args: unknown[]) => unknown;
        boundMethods.set(property, bound);
      }
      return bound;
    },
    set(_target, property, value) {
      const manager = getSingleton();
      return Reflect.set(manager, property, value, manager);
    },
    has(_target, property) {
      return property in getSingleton();
    },
    getPrototypeOf() {
      return NepaliInputManager.prototype;
    },
  },
);

export const nepaliInput: NepaliInputManager = lazySingleton;

if (typeof window !== "undefined") {
  (window as unknown as { NepaliInput: NepaliInputManager }).NepaliInput =
    nepaliInput;
  const currentScript =
    typeof document !== "undefined"
      ? (document as Document & { currentScript?: unknown }).currentScript
      : null;
  if (currentScript) getSingleton();
}

export { NepaliInputManager, preetiToUnicode, convertToUnicode };

export type {
  InputMode,
  NepaliInputOptions,
  WordRange,
  TransliterationResult,
} from "./nepali-input";

export default nepaliInput;

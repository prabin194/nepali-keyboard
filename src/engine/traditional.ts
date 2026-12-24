import {
  TRADITIONAL_KEY_MAP,
  TRADITIONAL_SHIFT_KEY_MAP,
} from "../constants/traditional-map";

export function getTraditionalKeyValue(key: string): string {
  return TRADITIONAL_SHIFT_KEY_MAP[key] || TRADITIONAL_KEY_MAP[key] || key;
}

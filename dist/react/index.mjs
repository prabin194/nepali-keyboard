import {
  nepaliInput
} from "../chunk-3UDAXXYK.mjs";

// src/react/index.ts
import { useEffect, useRef, useState, useCallback } from "react";
function useNepaliInput(options = {}) {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(options.enabled ?? nepaliInput.isEnabled());
  const [mode, setModeState] = useState(options.mode ?? nepaliInput.getMode());
  useEffect(() => {
    if (options.mode) nepaliInput.setMode(options.mode);
    if (options.enabled !== void 0) {
      if (options.enabled) nepaliInput.enable();
      else nepaliInput.disable();
    }
  }, [options.mode, options.enabled]);
  useEffect(() => {
    const unsubToggle = nepaliInput.on("toggle", (val) => setEnabled(Boolean(val)));
    const unsubMode = nepaliInput.on("modeChange", (val) => setModeState(val));
    return () => {
      unsubToggle();
      unsubMode();
    };
  }, []);
  const toggle = useCallback(() => {
    nepaliInput.toggle();
  }, []);
  const toggleMode = useCallback(() => {
    nepaliInput.toggleMode();
  }, []);
  const setMode = useCallback((newMode) => {
    nepaliInput.setMode(newMode);
  }, []);
  return {
    ref,
    enabled,
    mode,
    toggle,
    toggleMode,
    setMode,
    manager: nepaliInput
  };
}
var react_default = useNepaliInput;
export {
  react_default as default,
  useNepaliInput
};

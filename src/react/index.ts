import { useEffect, useRef, useState, useCallback } from 'react';
import { nepaliInput, InputMode, NepaliInputOptions } from '../nepali-input';

export interface UseNepaliInputOptions extends NepaliInputOptions {}

export function useNepaliInput<T extends HTMLInputElement | HTMLTextAreaElement = HTMLInputElement>(
  options: UseNepaliInputOptions = {}
) {
  const ref = useRef<T | null>(null);
  const [enabled, setEnabled] = useState<boolean>(options.enabled ?? nepaliInput.isEnabled());
  const [mode, setModeState] = useState<InputMode>(options.mode ?? nepaliInput.getMode());

  useEffect(() => {
    if (options.mode) nepaliInput.setMode(options.mode);
    if (options.enabled !== undefined) {
      if (options.enabled) nepaliInput.enable();
      else nepaliInput.disable();
    }
  }, [options.mode, options.enabled]);

  useEffect(() => {
    const unsubToggle = nepaliInput.on('toggle', (val) => setEnabled(Boolean(val)));
    const unsubMode = nepaliInput.on('modeChange', (val) => setModeState(val as InputMode));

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

  const setMode = useCallback((newMode: InputMode) => {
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

export default useNepaliInput;

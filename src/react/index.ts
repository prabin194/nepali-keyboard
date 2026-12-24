import { useEffect, useRef, useState, useCallback } from "react";
import {
  NepaliInputManager,
  InputMode,
  NepaliInputOptions,
} from "../nepali-input";

export type UseNepaliInputOptions = Omit<NepaliInputOptions, "bindGlobal">;

export function useNepaliInput<
  T extends HTMLInputElement | HTMLTextAreaElement = HTMLInputElement,
>(options: UseNepaliInputOptions = {}) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const [manager, setManager] = useState<NepaliInputManager>(
    () => new NepaliInputManager({ ...optionsRef.current, bindGlobal: false }),
  );

  const [enabled, setEnabled] = useState<boolean>(manager.isEnabled());
  const [mode, setModeState] = useState<InputMode>(manager.getMode());

  const detachRef = useRef<(() => void) | null>(null);
  const nodeRef = useRef<T | null>(null);

  const ref = useCallback(
    (node: T | null) => {
      detachRef.current?.();
      detachRef.current = null;
      nodeRef.current = node;
      if (node && !manager.isDestroyed())
        detachRef.current = manager.attachField(node);
    },
    [manager],
  );

  useEffect(() => {
    // React StrictMode runs effect cleanup then setup again with the same closure.
    // The old manager was destroyed by cleanup, so create a fresh one and reattach.
    if (manager.isDestroyed()) {
      const replacement = new NepaliInputManager({
        ...optionsRef.current,
        bindGlobal: false,
      });
      if (nodeRef.current)
        detachRef.current = replacement.attachField(nodeRef.current);
      setManager(replacement);
      return;
    }

    setEnabled(manager.isEnabled());
    setModeState(manager.getMode());
    if (nodeRef.current && !detachRef.current) {
      detachRef.current = manager.attachField(nodeRef.current);
    }

    return () => {
      detachRef.current?.();
      detachRef.current = null;
      manager.destroy();
    };
  }, [manager]);

  const {
    enabled: optionEnabled,
    mode: optionMode,
    autoEnable,
    theme,
    indicatorClass,
    suggestionClass,
    disabledRoutes,
    customWords,
  } = options;

  useEffect(() => {
    manager.configure(
      {
        enabled: optionEnabled,
        mode: optionMode,
        autoEnable,
        theme,
        indicatorClass,
        suggestionClass,
        disabledRoutes,
        customWords: customWords ?? {},
      },
      true,
    );
  }, [
    manager,
    optionEnabled,
    optionMode,
    autoEnable,
    theme,
    indicatorClass,
    suggestionClass,
    disabledRoutes,
    customWords,
  ]);

  useEffect(() => {
    setEnabled(manager.isEnabled());
    setModeState(manager.getMode());
    const unsubToggle = manager.on("toggle", (val) => setEnabled(Boolean(val)));
    const unsubMode = manager.on("modeChange", (val) =>
      setModeState(val as InputMode),
    );

    return () => {
      unsubToggle();
      unsubMode();
    };
  }, [manager]);

  const toggle = useCallback(() => {
    manager.toggle();
  }, [manager]);

  const toggleMode = useCallback(() => {
    manager.toggleMode();
  }, [manager]);

  const setMode = useCallback(
    (newMode: InputMode) => {
      manager.setMode(newMode);
    },
    [manager],
  );

  return {
    ref,
    enabled,
    mode,
    toggle,
    toggleMode,
    setMode,
    manager,
  };
}

export default useNepaliInput;

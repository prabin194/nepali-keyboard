import { a as NepaliInputOptions, I as InputMode, N as NepaliInputManager } from '../nepali-input-Chbsc9vH.mjs';
import * as react from 'react';

interface UseNepaliInputOptions extends NepaliInputOptions {
}
declare function useNepaliInput<T extends HTMLInputElement | HTMLTextAreaElement = HTMLInputElement>(options?: UseNepaliInputOptions): {
    ref: react.RefObject<T | null>;
    enabled: boolean;
    mode: InputMode;
    toggle: () => void;
    toggleMode: () => void;
    setMode: (newMode: InputMode) => void;
    manager: NepaliInputManager;
};

export { type UseNepaliInputOptions, useNepaliInput as default, useNepaliInput };

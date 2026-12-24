<p align="center">
  <img src="docs/logo.svg" alt="nepali-keyboard" width="328">
</p>

# nepali-keyboard

[![npm version](https://img.shields.io/npm/v/nepali-keyboard.svg)](https://www.npmjs.com/package/nepali-keyboard)
[![Live Demo](https://img.shields.io/badge/Live-Demo%20%F0%9F%87%B3%F0%9F%87%B5-38bdf8)](https://prabin194.github.io/nepali-keyboard)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

A lightweight, zero-dependency JavaScript & TypeScript library for **live Nepali DOM input transliteration**, **React hooks**, **Romanized & Traditional keyboard support**, and **Preeti font to Unicode conversion**.

> **Preeti scope:** `preetiToUnicode` / `convertToUnicode` are **converter-only** APIs for text that is already typed in Preeti font. They are not live keyboard input modes. For live typing, use **Romanized** or **Traditional** mode.

**[Live demo](https://prabin194.github.io/nepali-keyboard) · [Documentation](https://prabin194.github.io/nepali-keyboard/docs.html) · [Keyboard map](https://prabin194.github.io/nepali-keyboard/docs.html#docs-keymap) · [Changelog](https://prabin194.github.io/nepali-keyboard/changelog.html)**

## Features

- **Real-time Romanized input** — `namaste` ➔ `नमस्ते`, with dictionary/custom words and phonetic fallback.
- **Traditional layout** — fixed Preeti-style keyboard mapping, switchable at runtime.
- **React hook** — StrictMode-safe `useNepaliInput` from `nepali-keyboard/react`.
- **Preeti → Unicode** — converts existing Preeti-font text to Devanagari Unicode.
- **Nepali punctuation & digits** — `.` types `।` (पूर्णविराम) in Romanized mode, with context-aware literals for decimals, URLs, emails, domains, files, and IP addresses; `=` types `।` in Traditional mode; `0`–`9` type `०`–`९`.
- **Suggestions & accessibility** — up to three suggestions with arrow/Enter/Tab/Escape navigation and ARIA listbox semantics.
- **Themes & custom CSS** — `theme: 'light' | 'dark' | 'auto'` and customizable badge/popup classes.
- **Zero dependencies** — ESM, CJS, and IIFE builds with TypeScript types included.

## Installation

```bash
npm install nepali-keyboard
```

## Quick start

### React (`nepali-keyboard/react`)

```tsx
import { useNepaliInput } from 'nepali-keyboard/react';

export function MyNepaliForm() {
  const { ref, mode, toggleMode } = useNepaliInput({
    mode: 'romanized',
    theme: 'auto',
    customWords: { myword: 'मेरोशब्द' }
  });

  return (
    <div>
      <button type="button" onClick={toggleMode}>Mode: {mode}</button>
      <input ref={ref} className="nepali-unicode" placeholder="प्रविष्ट गर्नुहोस्" />
    </div>
  );
}
```

### Vanilla / global

```ts
import { nepaliInput, NepaliInputManager, preetiToUnicode, convertToUnicode } from 'nepali-keyboard';

nepaliInput.configure({ theme: 'dark', mode: 'romanized' });
const result = nepaliInput.convertText('namaste ram');
console.log(result.value); // "नमस्ते राम"

const off = nepaliInput.on('modeChange', (mode) => console.log(`Mode: ${mode}`));
off();

const manager = new NepaliInputManager({ bindGlobal: false });
const detach = manager.attachField(document.querySelector('input')!);
detach();
manager.destroy();

preetiToUnicode('k|m'); // "फ्र"
convertToUnicode('g]kfn.'); // "नेपाल।"
```

Classic `<script>` usage loads `dist/index.global.js` (or `docs/nepali-keyboard.min.js`), exposes `window.NepaliKeyboard`, and auto-binds `window.NepaliInput` immediately.

## Documentation

Full options, events, methods, converters, React hook behavior, and both keyboard maps live on the website:

- [Usage](https://prabin194.github.io/nepali-keyboard/docs.html#docs-usage)
- [Options](https://prabin194.github.io/nepali-keyboard/docs.html#docs-options)
- [Events](https://prabin194.github.io/nepali-keyboard/docs.html#docs-events)
- [Methods](https://prabin194.github.io/nepali-keyboard/docs.html#docs-methods)
- [Converters](https://prabin194.github.io/nepali-keyboard/docs.html#docs-converters)
- [React hook](https://prabin194.github.io/nepali-keyboard/docs.html#docs-react)
- [Keyboard map](https://prabin194.github.io/nepali-keyboard/docs.html#docs-keymap)
- [Keyboard shortcuts](https://prabin194.github.io/nepali-keyboard/docs.html#docs-shortcuts)

## License

[MIT](LICENSE) &copy; Prabin Paudel

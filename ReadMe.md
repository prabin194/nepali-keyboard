# nepali-keyboard

[![npm version](https://img.shields.io/npm/v/nepali-keyboard.svg)](https://www.npmjs.com/package/nepali-keyboard)
[![Live Demo](https://img.shields.io/badge/Live-Demo%20%F0%9F%87%B3%F0%9F%87%B5-38bdf8)](https://prabin194.github.io/nepali-keyboard)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

A lightweight, zero-dependency JavaScript & TypeScript library for **live Nepali DOM input transliteration**, **React hooks**, **Romanized & Traditional keyboard support**, and **Preeti font to Unicode conversion**.

👉 **[View Live Interactive Demo](https://prabin194.github.io/nepali-keyboard)**

---

## Features

- 🇳🇵 **Real-Time Input Transliteration**: Automatic phonetic Romanized typing (`namaste` ➔ `नमस्ते`).
- ⚛️ **React Support**: Clean `useNepaliInput` React hook subpath export (`nepali-keyboard/react`).
- ⌨️ **Keyboard Layout Switching**: Switch between **Romanized** and **Traditional** layout modes (`Ctrl+Space` for ON/OFF, `Ctrl+Shift+Space` for mode toggle).
- 🎨 **Theme & Custom CSS**: Supports `theme: 'light' | 'dark' | 'auto'` and custom badge/popup CSS classes.
- 🔤 **Preeti to Unicode Conversion**: Convert Preeti font text to standard Devanagari Unicode.
- ⚡ **Zero External Dependencies**: Pure TypeScript/JavaScript with built-in ESM, CJS, and subpath type exports.
- ♿ **Accessibility & History Friendly**: Preserves native browser undo (`Ctrl+Z`) and includes ARIA live status indicators.

---

## Installation

```bash
npm install nepali-keyboard
```

---

## Usage

### 1. React Hook Usage (`nepali-keyboard/react`)

```tsx
import React from 'react';
import { useNepaliInput } from 'nepali-keyboard/react';

export function MyNepaliForm() {
  const { ref, enabled, mode, toggle, toggleMode } = useNepaliInput({
    mode: 'romanized',
    theme: 'auto'
  });

  return (
    <div>
      <button type="button" onClick={toggleMode}>
        Mode: {mode}
      </button>
      <input ref={ref} className="nepali-unicode" placeholder="प्रविष्ट गर्नुहोस्" />
    </div>
  );
}
```

### 2. Standard Transliteration & Conversion

```ts
import { nepaliInput, preetiToUnicode } from 'nepali-keyboard';

// Convert Romanized text strings programmatically
const unicodeText = nepaliInput.convertText("namaste ram");
console.log(unicodeText.value); // Output: "नमस्ते राम"

// Preeti font conversion
const unicode = preetiToUnicode("k|m");
console.log(unicode); // Output: "फ्र"

// Configure options & events
nepaliInput.configure({ theme: 'dark' });
nepaliInput.on('modeChange', (mode) => console.log(`Mode is now ${mode}`));
```

---

## License

[ISC](LICENSE) &copy; Prabin Paudel
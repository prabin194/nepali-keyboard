<p align="center">
  <img src="docs/logo.svg" alt="nepali-keyboard" width="328">
</p>

# nepali-keyboard

[![npm version](https://img.shields.io/npm/v/nepali-keyboard.svg)](https://www.npmjs.com/package/nepali-keyboard)
[![Live Demo](https://img.shields.io/badge/Live-Demo%20%F0%9F%87%B3%F0%9F%87%B5-38bdf8)](https://prabin194.github.io/nepali-keyboard)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

A lightweight, zero-dependency JavaScript & TypeScript library for **live Nepali DOM input transliteration**, **React hooks**, **Romanized & Traditional keyboard support**, and **Preeti font to Unicode conversion**.

> **Preeti scope:** `preetiToUnicode` / `convertToUnicode` are **converter-only** APIs for text that is already typed in Preeti font. They are not live keyboard input modes. For live typing, use **Romanized** mode or **Traditional** mode (a Preeti-style keyboard layout).

👉 **[View Live Interactive Demo](https://prabin194.github.io/nepali-keyboard)**

---

## Features

- 🇳🇵 **Real-Time Input Transliteration**: Automatic phonetic Romanized typing (`namaste` ➔ `नमस्ते`).
- ⚛️ **React Support**: Clean `useNepaliInput` React hook subpath export (`nepali-keyboard/react`), StrictMode-safe.
- ⌨️ **Keyboard Layout Switching**: Switch between **Romanized** and **Traditional** layout modes (`Ctrl+Space` for ON/OFF, `Ctrl+Shift+Space` for mode toggle).
- 🎨 **Theme & Custom CSS**: Supports `theme: 'light' | 'dark' | 'auto'` (with live OS theme changes) and custom badge/popup CSS classes.
- 🔤 **Preeti to Unicode Conversion (converter-only)**: Convert existing Preeti font text to standard Devanagari Unicode.
- 📝 **Nepali Punctuation & Digits**: In Romanized mode, `.` types पूर्णविराम (`।`); press `.` twice for a literal period. Periods stay literal in decimals, URLs, emails, domains, files, and IP addresses. Digits `0`–`9` type `०`–`९` (custom words can override). In Traditional mode, `=` types `।`.
- 💬 **Multi-suggestion UI**: Up to three dictionary/custom-word/phonetic suggestions with keyboard navigation, ARIA listbox semantics, and mouse selection.
- ⚡ **Zero External Dependencies**: Pure TypeScript/JavaScript with CJS, ESM, and IIFE builds.
- ♿ **Accessibility & History Friendly**: Preserves native browser undo (`Ctrl+Z`) and includes ARIA status indicators.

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
  const { ref, enabled, mode, toggle, toggleMode, setMode, manager } = useNepaliInput({
    mode: 'romanized',
    theme: 'auto',
    customWords: { myword: 'मेरोशब्द' }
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

The hook creates a scoped manager (`bindGlobal: false`) per component, attaches it to the ref node, syncs changed/removed options on rerender, and cleans up on unmount. Under React StrictMode it replaces the manager after the simulated remount so the surviving instance stays active.

### 2. Vanilla / Global Usage

```ts
import { nepaliInput, NepaliInputManager, preetiToUnicode, convertToUnicode } from 'nepali-keyboard';

// Default singleton (lazily initialized on first API use)
const result = nepaliInput.convertText('namaste ram');
console.log(result.value); // "नमस्ते राम"

// Configure options & events
nepaliInput.configure({ theme: 'dark', mode: 'romanized' });
const offMode = nepaliInput.on('modeChange', (mode) => console.log(`Mode is now ${mode}`));
const offToggle = nepaliInput.on('toggle', (enabled) => console.log(`Enabled: ${enabled}`));
const offTranslit = nepaliInput.on('transliterate', (from, to) => console.log(from, '->', to));
offMode(); offToggle(); offTranslit();

// Scoped manager with custom words and explicit cleanup
const manager = new NepaliInputManager({ bindGlobal: false });
const detach = manager.attachField(document.querySelector('input')!);
manager.addCustomWords({ myword: 'मेरोशब्द' });
manager.removeCustomWords('myword');
detach();
manager.destroy();

// Preeti font conversion (converter-only)
console.log(preetiToUnicode('k|m')); // "फ्र"
console.log(convertToUnicode('g]kfn.')); // "नेपाल।"
```

Classic `<script>` usage loads `dist/index.global.js` (or `docs/nepali-keyboard.min.js`), exposes `window.NepaliKeyboard` and auto-binds `window.NepaliInput` immediately. ESM/CJS imports stay lazy until `nepaliInput` is first accessed.

### 3. Typing Modes

- **Romanized**: live phonetic transliteration (`namaste` ➔ `नमस्ते`). Words convert when a non-letter key is pressed; dictionary/custom words take priority and unknown words are transliterated phonetically. The `.` key types `।` for normal Nepali words, remains literal in numeric/URL/email/domain/file/IP contexts, and pressing `.` after `।` turns it into a literal `.`.
- **Traditional**: fixed Preeti-style keyboard mapping, including `=` ➔ `।`, digits `0`–`9` ➔ `०`–`९`, and `.` ➔ `र`.
- **Preeti conversion**: `preetiToUnicode` / `convertToUnicode` convert text strings that were typed in Preeti font. They do not intercept live keystrokes.

---

## Keyboard map

### Romanized mode

Romanized mode is phonetic and context-aware. It recognizes multi-letter consonants and vowel signs, maps digits, and looks up built-in/custom dictionary words before phonetic fallback.

**Independent vowels**

| Input | Output | Input | Output | Input | Output |
| --- | --- | --- | --- | --- | --- |
| `a` | अ | `aa` / `A` | आ | `i` | इ |
| `ee` / `ii` / `I` | ई | `u` | उ | `oo` / `uu` / `U` | ऊ |
| `e` | ए | `ai` | ऐ | `o` | ओ |
| `au` | औ | `ri` | ऋ | | |

**Vowel signs (after a consonant)**

| Input | Sign | Input | Sign | Input | Sign |
| --- | --- | --- | --- | --- | --- |
| `a` | (none) | `aa` / `A` | ा | `i` | ि |
| `ee` / `ii` / `I` | ी | `u` | ु | `oo` / `uu` / `U` | ू |
| `e` | े | `ai` | ै | `o` | ो |
| `au` | ौ | `ri` | ृ | | |

**Consonants**

| Input | Output | Input | Output | Input | Output |
| --- | --- | --- | --- | --- | --- |
| `k` / `q` | क | `kh` | ख | `g` | ग |
| `gh` | घ | `ng` / `NG` | ङ | `c` / `ch` | च |
| `chh` / `Ch` / `Chh` | छ | `j` / `z` | ज | `jh` | झ |
| `ny` | ञ | `T` | ट | `Th` | ठ |
| `D` | ड | `Dh` | ढ | `N` | ण |
| `t` | त | `th` | थ | `d` | द |
| `dh` | ध | `n` | न | `p` | प |
| `ph` / `f` | फ | `b` | ब | `bh` | भ |
| `m` | म | `y` | य | `r` | र |
| `l` | ल | `v` / `w` | व | `sh` | श |
| `Sh` | ष | `s` | स | `h` | ह |
| `ksh` / `x` | क्ष | `gy` / `jn` | ज्ञ | `tr` | त्र |

**Digits, punctuation and special words**

- `0`–`9` ➔ `०`–`९` (except when overridden by a custom word).
- `.` ➔ `।` in normal Nepali context; literal `.` in decimals (`12.5`), URLs (`https://`), emails (`a@b.com`), domains (`example.com`), files (`report.pdf`), underscores, and IP addresses.
- Common greetings, Nepanglish chat words, places, districts, and names are built in (for example `namaste` ➔ `नमस्ते`, `ram` ➔ `राम`, `k` ➔ `के`, `xa` ➔ `छ`, `kathmandu` ➔ `काठमाडौं`). Use `customWords` to add or override entries; custom word keys are normalized to lowercase.

### Traditional mode

Traditional mode maps each printable key directly (Preeti-style layout). Values not listed fall through unchanged.

| Key | Output | Key | Output | Key | Output | Key | Output |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `` ` `` | ञ | `1`–`0` | १–० | `-` | - | `=` | । |
| `q` | त्र | `w` | ध | `e` | भ | `r` | च |
| `t` | त | `y` | थ | `u` | ग | `i` | ष |
| `o` | य | `p` | उ | `[` | ृ | `]` | े |
| `\` | ्र | `a` | ब | `s` | क | `d` | म |
| `f` | ा | `g` | न | `h` | ज | `j` | व |
| `k` | प | `l` | ि | `;` | स | `'` | ु |
| `z` | श | `x` | ह | `c` | अ | `v` | ख |
| `b` | द | `n` | ल | `m` | फ | `,` | ए |
| `.` | र | `/` | ् | `~` | ञ् | `!`–`)` | १–० |
| `_` | - | `+` | + | `Q` | त्त | `W` | ढ |
| `E` | झ | `R` | ई | `T` | ट | `Y` | ठ |
| `U` | घ | `I` | क्ष | `O` | इ | `P` | ऊ |
| `{` | र् | `}` | ै | `|` | श्र | `A` | आ |
| `S` | श | `D` | ध | `F` | ू | `G` | घ |
| `H` | अ | `J` | झ | `K` | ख | `L` | ी |
| `:` | ः | `"` | ू | `Z` | ण | `X` | ं |
| `V` | ठ | `B` | द्य | `N` | ळ | `M` | ँ |
| `<` | ऐ | `>` | श्र | `?` | ? | | |

---

## Options

`NepaliInputOptions` / `UseNepaliInputOptions` (the React hook omits `bindGlobal`):

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | Turns live Nepali input on or off. |
| `mode` | `'romanized' \| 'traditional'` | stored mode or `'romanized'` | Active keyboard mode. |
| `autoEnable` | `boolean` | `true` | Auto-adds `nepali-unicode` to fields with Nepali context (e.g. Devanagari placeholder/label). |
| `theme` | `'light' \| 'dark' \| 'auto'` | `'auto'` | UI theme for indicator/suggestions; `'auto'` listens to the OS color-scheme media query. |
| `indicatorClass` | `string` | `''` | Extra CSS class on the status indicator. |
| `suggestionClass` | `string` | `''` | Extra CSS class on the suggestion popup. |
| `disabledRoutes` | `(string \| RegExp)[]` | `[]` | Routes where Nepali input is disabled. String entries match with `includes`; RegExp entries are tested statelessly (stateful `g`/`y` flags are ignored). |
| `customWords` | `Record<string, string>` | `{}` | Lowercase-normalized word translations used before phonetic fallback. |
| `bindGlobal` | `boolean` | `true` | Set `false` for element-scoped managers (the React hook does this automatically). |

Fields are skipped when they are disabled/readOnly/contentEditable, have a blocked type (`email`, `number`, `date`, `password`, `hidden`, `file`, `radio`, `checkbox`, `tel`, `url`), are inside an English-only context/name, or lack the `nepali-unicode` class after auto-detection.

---

## Events

`on(event, callback)` returns an unsubscribe function. `off(event, callback)` also removes a listener.

| Event | Callback arguments | When it fires |
| --- | --- | --- |
| `transliterate` | `(original, converted)` | A text conversion produces each converted word. |
| `modeChange` | `(mode: 'romanized' \| 'traditional')` | `setMode`, `toggleMode`, or `configure` changes the mode. |
| `toggle` | `(enabled: boolean)` | `enable`, `disable`, `toggle`, or `configure` changes enabled state. |

`configure()` emits `modeChange`/`toggle` only when the corresponding value actually changes.

---

## API reference

### Exports

- `nepaliInput` — lazy default `NepaliInputManager` singleton (also available as `window.NepaliInput` in browser/global builds).
- `NepaliInputManager` — configurable manager class.
- `useNepaliInput` — React hook from `nepali-keyboard/react`.
- `preetiToUnicode(text)` — converts Preeti-font text to Unicode.
- `convertToUnicode(text)` — symbol/Preeti-style converter sharing the same post-processing rules.
- Types: `InputMode`, `ThemeMode`, `NepaliInputOptions`, `UseNepaliInputOptions`, `WordRange`, `TransliterationResult`.

### `NepaliInputManager`

| Method | Description |
| --- | --- |
| `new NepaliInputManager(options?)` | Creates a manager. Sets up shared global listeners unless `bindGlobal: false`. |
| `configure(options, resetMissing?)` | Updates options; with `resetMissing: true` resets omitted options to defaults (used by the React hook). |
| `isEnabled()` / `enable()` / `disable()` / `toggle()` | Read or change enabled state. |
| `getMode()` / `setMode(mode)` / `toggleMode()` | Read or change Romanized/Traditional mode (persisted in `localStorage`). |
| `isDestroyed()` / `destroy()` | Check lifecycle state or remove all listeners, UI elements, timers, and subscriptions. |
| `on(event, callback)` / `off(event, callback)` | Subscribe to `transliterate`, `modeChange`, and `toggle`. |
| `getCustomWords()` / `addCustomWords(words)` / `setCustomWords(words)` / `removeCustomWords(words)` | Manage custom dictionary entries. `setCustomWords` and `configure({ customWords })` replace all entries; keys are lowercase. |
| `transliterateWord(word)` | Converts a single Romanized word (custom/dictionary word first, then phonetic fallback). |
| `convertText(value, caretPosition?, forceFinalWord?)` | Converts a text string, returning `{ value, caret, conversions }`. |
| `getSuggestions(word)` | Returns up to three suggestions: dictionary/custom word first, then a phonetic alternative. |
| `getCurrentRomanWordRange(el)` | Returns `{ start, end, word }` for the Roman word at the caret. |
| `updateSuggestion(el)` | Refreshes the suggestion popup for a field. |
| `acceptSuggestion(value?)` | Accepts the active or supplied suggestion in the active field. |
| `updateUI(el)` / `refreshUI()` | Shows/refreshes the indicator and suggestion UI. |
| `initField(el)` / `initAll(root?)` | Adds ready state/title metadata to eligible fields. |
| `attachField(el)` | Binds local listeners to one field without global listeners; returns a detach function. |
| `detachField(el)` | Removes local listeners from a field. |
| `shouldSkip(el)` | Reports whether a field is skipped by current options/routes. |
| `handleKeyDown(event)` | Handles a keyboard event (shortcuts, suggestions, printable keys); returns whether it handled the event. |

### Converters

- `preetiToUnicode(text)` and `convertToUnicode(text)` share symbol tables and post-processing (reph, letter `l`/ikar, wrong-ee and repeated matra fixes). Conversion is single-pass and safe on large inputs.
- They are converter-only APIs and do not install keyboard listeners.

### React hook

`useNepaliInput(options?)` returns `{ ref, enabled, mode, toggle, toggleMode, setMode, manager }`.

- Attach `ref` to an `<input>` or `<textarea>`.
- `enabled` and `mode` track manager events.
- Changed options are applied on rerender; removed options reset to defaults.
- Cleanup detaches listeners and destroys the manager.

---

## Development

```bash
npm run build            # CJS/ESM/IIFE + types, then sync docs bundle/version
npm test                 # typecheck + build + tests + validation
npm run test:coverage    # Node test coverage thresholds
npm run test:e2e         # Real Chrome headless demo E2E
npm run test:all         # Coverage + E2E
npm run fuzz             # Seeded deterministic converter/transliteration fuzz
npm run bench            # Converter/transliteration micro-benchmarks
npm run lint             # TypeScript + source lint checks
npm run format:check     # Prettier check
```

---

## License

[MIT](LICENSE) &copy; Prabin Paudel

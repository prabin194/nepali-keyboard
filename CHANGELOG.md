# Changelog

All notable changes to the `nepali-keyboard` package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-08-07

### Added
- **Live DOM Transliteration Engine (`nepaliInput`)**: Added real-time Romanized phonetic transliteration for input fields (`namaste` ➔ `नमस्ते`).
- **Keyboard Shortcuts**: Added `Ctrl+Space` for ON/OFF toggle and `Ctrl+Shift+Space` for mode toggling (`Romanized` vs `Traditional`).
- **React Hook Subpath Export (`nepali-keyboard/react`)**: Added `useNepaliInput` React hook for component-level input integration.
- **Theme & Custom Class Support**: Added `theme: 'light' | 'dark' | 'auto'`, `indicatorClass`, and `suggestionClass` options.
- **Lifecycle Event Emitter**: Added `.on('transliterate')`, `.on('modeChange')`, and `.on('toggle')` callback subscriptions.
- **TypeScript Support**: Full type definitions (`.d.ts`) included out-of-the-box with dual CJS/ESM bundling.
- **Accessibility & Undo History**: Added ARIA status roles and preserved native browser edit history (`Ctrl+Z`).

### Fixed
- Fixed regex string substitution bug in `preetiToUnicode` and `convertToUnicode` for Preeti ikar (`l`) modifiers.

### Changed
- Refactored architecture to SOLID modular TypeScript design (`src/constants`, `src/engine`, `src/dom`, `src/ui`, `src/events`, `src/react`).
- Every file constrained to ≤ 250 lines and every function constrained to ≤ 25 lines.

### Removed
- Removed legacy uncompiled `modules/` folder and root `index.js` in favor of clean `src/` TypeScript architecture.

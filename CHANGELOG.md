# Changelog

All notable changes to the `nepali-keyboard` package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.1] - 2026-12-24

### Changed
- Website documentation now mirrors the full README reference (Usage, Options, Events, Methods, Converters, React hook, Keyboard map, Keyboard shortcuts), and the README was trimmed to a concise overview linking to the website docs.
- Migrated repository tooling (build, lint, sync-docs, E2E, fuzz, benchmark scripts), the test suite, and docs browser scripts from JavaScript to TypeScript; `npm run build` compiles `docs/site.ts` and `docs/docs.ts` to the browser scripts.
- Docs version sync now also updates the landing footer and docs crumb, not only the header version tag.

### Fixed
- Hardened the headless-Chrome demo E2E against intermittent CI failures: explicit UI-state polling, per-attempt browser profile isolation with up to 3 retries, and polling for the mobile overflow check.

## [1.4.0] - 2026-12-24

### Added
- Context-aware Romanized period handling: `.` types पूर्णविराम (`।`), stays literal in decimals, URLs, emails, bare domains, files, underscores, and IP addresses, and `.` twice produces a literal period. ([#1](https://github.com/prabin194/nepali-keyboard/issues/1))
- Traditional mode `=` key mapping to पूर्णविराम (`।`).
- Reachable Devanagari digit input (`0`–`9` ➔ `०`–`९`) in Romanized mode, with custom-word override support.
- Custom word management APIs: `getCustomWords`, `addCustomWords`, `setCustomWords`, and `removeCustomWords`.
- Scoped manager lifecycle APIs: `attachField`, `detachField`, `destroy`, and `bindGlobal` option.
- Clickable multi-suggestion UI that renders all engine suggestions (up to 3).
- Shared converter rule tables for Preeti and Unicode conversion.
- Automated `docs/nepali-keyboard.min.js` and docs version tag sync script (minified from the global build).
- Multi-suggestion keyboard navigation (ArrowUp/ArrowDown/Enter/Tab/Escape) with ARIA listbox/option attributes and selected state.
- Legacy browsers / cached UI support: indicator and suggestion elements restyle on `configure({ theme })`, and `theme: 'auto'` listens for OS color-scheme changes.
- Real-browser demo E2E test (headless Chrome via CDP), seeded fuzz tooling, converter benchmarks, and CI workflow.
- README keyboard maps for Romanized and Traditional modes plus full options, events, and API reference.

### Fixed
- `nepaliInput` is now a lazy proxy singleton: importing converter/React APIs no longer installs global listeners, while classic `<script>` loading still auto-binds immediately.
- React `useNepaliInput` is StrictMode-safe, replaces its manager after the simulated remount, syncs/removes options on rerender, and `configure()` emits `toggle`/`modeChange` only on actual changes.
- Scoped/React managers (`bindGlobal: false`) now handle suggestion and indicator clicks locally without relying on global listeners.
- Suggestion and field-title UI refresh after input/selection and mode/toggle changes; competing global managers only let the eligible owner handle a field.
- Post-`destroy()` method guards and blur timer cleanup; multi-manager local field attachment now unmarks ownership correctly.
- Preeti conversion no longer chunks input, avoiding boundary bugs and keeping post-processing parity with Unicode conversion.
- `disabledRoutes` RegExp entries are tested statelessly so `/g` and `/y` patterns cannot alternate results.
- Custom word keys are normalized to lowercase; `configure({ customWords })` replaces earlier custom words.
- Build outputs are self-contained (no hashed shared chunks), so repeated builds/tests no longer dirty git.
- Converter parity tests now cover shared post-processing, and React hook tests fail loudly instead of silently skipping when `module.registerHooks` is unavailable.

- React hook now honors all options (`theme`, `customWords`, `autoEnable`, classes, `disabledRoutes`), initializes refs correctly, and uses per-hook manager state with cleanup.
- React controlled-input compatibility: DOM value updates use the native prototype setter and dispatch input/change events.
- Suggestion selection now uses the clicked suggestion value instead of always accepting `suggestions[0]`.
- Global document/window listeners are shared across managers and fully removed on `destroy()`, avoiding duplicate handlers.
- DOM typing converts only the current word on non-letter keys instead of reconverting the whole field on every keystroke.
- Preeti/Unicode converter rule duplication removed and large-input `convertToUnicode` performance optimized with identical output (including context-sensitive symbol pairs).
- Documentation license updated from ISC to MIT to match `package.json` and `LICENSE`.

### Changed
- Expanded test suite with DOM, React hook, follow-up edge cases, traditional layout, suggestion, converter, cleanup, and custom-word coverage; `npm test` now runs typecheck, build/docs sync, tests, and internal validation.
- Added lint/format/coverage/prepublishOnly scripts, `engines.node >= 22.15.0` (required by hook tests using `module.registerHooks`), and deterministic self-contained builds.

## [1.3.0] - 2026-08-07

### Added
- **Nepanglish Chat Transliteration**: Added built-in support for Nepanglish chat spellings (`k xa` ➔ `के छ`, `xaina` ➔ `छैन`, `hunxa` ➔ `हुन्छ`, `garcha` ➔ `गर्छ`).
- **All 77 Districts of Nepal**: Added entries for all 77 districts (`kathmandu`, `pokhara`, `achham`, `baglung`, `baitadi`, `solukhumbu`, etc.).
- **Government & Formal Titles**: Added administrative vocabulary (`wada-adhyakshya`, `nagarpalika`, `gaunpalika`, `nagarikta`, `sachib`, `adhikrit`).
- **Comprehensive Surnames**: Expanded surname coverage (`paudel`, `poudel`, `paudyal`, `shrestha`, `bhattarai`, `thapa`, `karki`, `gurung`, `dahal`, `subedi`, `neupane`, `bhandari`, `singh`).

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

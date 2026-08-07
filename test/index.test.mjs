import assert from 'node:assert/strict';
import test from 'node:test';
import { nepaliInput, NepaliInputManager, preetiToUnicode, convertToUnicode } from '../dist/index.mjs';

test('preetiToUnicode converts Preeti text to Unicode', () => {
  assert.equal(preetiToUnicode('k|m'), 'फ्र');
});

test('convertToUnicode converts symbol strings to Unicode', () => {
  assert.equal(convertToUnicode('k|m'), 'फ्र');
});

test('nepaliInput transliterates Romanized Nepali words', () => {
  assert.equal(nepaliInput.transliterateWord('namaste'), 'नमस्ते');
  assert.equal(nepaliInput.transliterateWord('ram'), 'राम');
});

test('NepaliInputManager converts text string with Romanized words', () => {
  const manager = new NepaliInputManager({ enabled: true, mode: 'romanized' });
  const result = manager.convertText('namaste ram');
  assert.equal(result.value, 'नमस्ते राम');
});

test('NepaliInputManager emits event callbacks', () => {
  const manager = new NepaliInputManager({ enabled: true, mode: 'romanized' });
  let modeChanged = '';

  manager.on('modeChange', (newMode) => {
    modeChanged = newMode;
  });

  manager.setMode('traditional');
  assert.equal(modeChanged, 'traditional');
});

test('NepaliInputManager configures custom options', () => {
  const manager = new NepaliInputManager({ enabled: true, theme: 'light' });
  manager.configure({ theme: 'dark' });
  assert.equal(manager.isEnabled(), true);
});

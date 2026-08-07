import { nepaliInput, NepaliInputManager } from './nepali-input';
import preetiToUnicode from './preeti';
import convertToUnicode from './unicode';

export {
  nepaliInput,
  NepaliInputManager,
  preetiToUnicode,
  convertToUnicode
};

export type { InputMode, NepaliInputOptions, WordRange, TransliterationResult } from './nepali-input';

export default nepaliInput;

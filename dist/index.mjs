import {
  NepaliInputManager,
  nepaliInput
} from "./chunk-MKHMVX4W.mjs";

// src/preeti.ts
var replaceSymbols = (chunk, symbolsLength, symbolsOne, symbolsTwo) => {
  let modifiedChunk = chunk;
  const symbolMap = {};
  for (let i = 0; i < symbolsLength; i++) {
    symbolMap[symbolsOne[i]] = symbolsTwo[i];
  }
  Object.entries(symbolMap).forEach(([symbol, replacement]) => {
    modifiedChunk = modifiedChunk.split(symbol).join(replacement);
  });
  modifiedChunk = modifiedChunk.replace(/l([^\s])/g, "$1\u093F");
  modifiedChunk = modifiedChunk.replace(/ि्([^िःँं़])/g, "\u094D$1\u093F");
  modifiedChunk = modifiedChunk.replace(/िं्([^िःँं़])/g, "\u094D$1\u093F\u0902");
  modifiedChunk = modifiedChunk.replace(/=/g, ".").replace(/_/g, ")").replace(/Ö/g, "=").replace(/Ù/g, ";").replace(/…/g, "\u2018").replace(/Ú/g, "\u2019").replace(/Û/g, "!").replace(/Ü/g, "%").replace(/æ/g, "\u201C").replace(/Æ/g, "\u201D").replace(/±/g, "+").replace(/-/g, "(").replace(/</g, "?");
  return modifiedChunk;
};
var preetiToUnicode = (textToConvert) => {
  const symbolsOne = ["\xE7", "\u02DC", ".", "'m", "]m", "Fmf", "Fm", ")", "!", "@", "#", "$", "%", "^", "&", "*", "(", "k|m", "em", "km", "Qm", "qm", "N\u02DC", "\xA1", "\xA2", "1", "2", "4", ">", "?", "B", "I", "Q", "\xDF", "q", "\u201E", "\u2039", "\u2022", "\u203A", "\xA7", "\xB0", "\xB6", "\xBF", "\xC5", "\xCB", "\xCC", "\xCD", "\xCE", "\xDD", "\xE5", "6\xAB", "7\xAB", "8\xAB", "9\xAB", "\xD8", "|", "8\xDE", "9\xDE", "S", "s", "V", "v", "U", "u", "\xA3", "3", "\xAA", "R", "r", "5", "H", "h", "\u2030", "\xB4", "~", "`", "6", "7", "8", "9", "0", "T", "t", "Y", "y", "b", "W", "w", "G", "g", "K", "k", "\u02C6", "A", "a", "E", "e", "D", "d", "o", "/", "N", "n", "J", "j", "Z", "z", "i", ":", ";", "X", "x", "cf\u2018", "c\u2018f", "cf}", "cf]", "cf", "c", "O{", "O", "pm", "p", "C", "P]", "P", "f\u2018", '"', "'", "+", "f", "[", "\\", "]", "}", "F", "L", "M", "\u094D\u093E", "\u094D\u094B", "\u094D\u094C", "\u0905\u094B", "\u0905\u093E", "\u0906\u0948", "\u0906\u0947", "\u093E\u094B", "\u093E\u0945", "\u093E\u094B", "\u0902\u0941", "\u0947\u0947", "\u0905\u0948", "\u093E\u094B", "\u0905\u0947", "\u0902\u093E", "\u0905\u0945", "\u093E\u0948", "\u0948\u093E", "\u0902\u0943", "\u0901\u093E", "\u0901\u0942", "\u0947\u093E", "\u0902\u0947"];
  const symbolsTwo = ["\u0950", "\u093D", "\u0964", "m'", "m]", "mfF", "mF", "\u0966", "\u0967", "\u0968", "\u0969", "\u096A", "\u096B", "\u096C", "\u096D", "\u096E", "\u096F", "\u092B\u094D\u0930", "\u091D", "\u092B", "\u0915\u094D\u0924", "\u0915\u094D\u0930", "\u0932", "\u091C\u094D\u091E\u094D", "\u0926\u094D\u0918", "\u091C\u094D\u091E", "\u0926\u094D\u0926", "\u0926\u094D\u0927", "\u0936\u094D\u0930", "\u0930\u0941", "\u0926\u094D\u092F", "\u0915\u094D\u0937\u094D", "\u0924\u094D\u0924", "\u0926\u094D\u092E", "\u0924\u094D\u0930", "\u0927\u094D\u0930", "\u0919\u094D\u0918", "\u0921\u094D\u0921", "\u0926\u094D\u0930", "\u091F\u094D\u091F", "\u0921\u094D\u0922", "\u0920\u094D\u0920", "\u0930\u0942", "\u0939\u0943", "\u0919\u094D\u0917", "\u0924\u094D\u0930", "\u0919\u094D\u0915", "\u0919\u094D\u0916", "\u091F\u094D\u0920", "\u0926\u094D\u0935", "\u091F\u094D\u0930", "\u0920\u094D\u0930", "\u0921\u094D\u0930", "\u0922\u094D\u0930", "\u094D\u092F", "\u094D\u0930", "\u0921\u093C", "\u0922\u093C", "\u0915\u094D", "\u0915", "\u0916\u094D", "\u0916", "\u0917\u094D", "\u0917", "\u0918\u094D", "\u0918", "\u0919", "\u091A\u094D", "\u091A", "\u091B", "\u091C\u094D", "\u091C", "\u091D\u094D", "\u091D", "\u091E\u094D", "\u091E", "\u091F", "\u0920", "\u0921", "\u0922", "\u0923\u094D", "\u0924\u094D", "\u0924", "\u0925\u094D", "\u0925", "\u0926", "\u0927\u094D", "\u0927", "\u0928\u094D", "\u0928", "\u092A\u094D", "\u092A", "\u092B\u094D", "\u092C\u094D", "\u092C", "\u092D\u094D", "\u092D", "\u092E\u094D", "\u092E", "\u092F", "\u0930", "\u0932\u094D", "\u0932", "\u0935\u094D", "\u0935", "\u0936\u094D", "\u0936", "\u0937\u094D", "\u0938\u094D", "\u0938", "\u0939\u094D", "\u0939", "\u0911", "\u0911", "\u0914", "\u0913", "\u0906", "\u0905", "\u0908", "\u0907", "\u090A", "\u0909", "\u090B", "\u0910", "\u090F", "\u0949", "\u0942", "\u0941", "\u0902", "\u093E", "\u0943", "\u094D", "\u0947", "\u0948", "\u0901", "\u0940", "\u0903", "", "\u0947", "\u0948", "\u0913", "\u0906", "\u0914", "\u0913", "\u094B", "\u0949", "\u094B", "\u0941\u0902", "\u0947", "\u0905\u200D\u0948", "\u094B", "\u0905\u200D\u0947", "\u093E\u0902", "\u0905\u200D\u0945", "\u094C", "\u094C", "\u0943\u0902", "\u093E\u0901", "\u0942\u0901", "\u094B", "\u0947\u0902"];
  const symbolsLength = symbolsOne.length;
  const maxTextSize = 6e3;
  const processedChunks = [];
  let startIndex = 0;
  let endIndex = 0;
  let hasNextChunk = true;
  while (hasNextChunk) {
    startIndex = endIndex;
    if (endIndex < textToConvert.length - maxTextSize) {
      endIndex += maxTextSize;
      while (textToConvert.charAt(endIndex) !== " ") {
        endIndex--;
      }
    } else {
      endIndex = textToConvert.length;
      hasNextChunk = false;
    }
    const chunk = textToConvert.substring(startIndex, endIndex);
    const processedChunk = replaceSymbols(chunk, symbolsLength, symbolsOne, symbolsTwo);
    processedChunks.push(processedChunk);
  }
  return processedChunks.join("");
};
var preeti_default = preetiToUnicode;

// src/unicode.ts
var replaceSymbols2 = (textToConvert, symbolCount, symbolsToReplace, correspondingUnicodeSymbols) => {
  let result = textToConvert;
  if (result !== "") {
    for (let symbolIdx = 0; symbolIdx < symbolCount; symbolIdx++) {
      let index = result.indexOf(symbolsToReplace[symbolIdx]);
      while (index !== -1) {
        result = result.replace(symbolsToReplace[symbolIdx], correspondingUnicodeSymbols[symbolIdx]);
        index = result.indexOf(symbolsToReplace[symbolIdx], index + 1);
      }
    }
    let positionOfI = result.indexOf("l");
    while (positionOfI !== -1) {
      let nextChar = result.charAt(positionOfI + 1);
      let charToReplace = "l" + nextChar;
      result = result.replace(charToReplace, nextChar + "\u093F");
      positionOfI = result.indexOf("l", positionOfI + 1);
    }
    let positionOfWrongEe = result.indexOf("\u093F\u094D");
    while (positionOfWrongEe !== -1) {
      let consonantNextToWrongEe = result.charAt(positionOfWrongEe + 2);
      let charToReplace = "\u093F\u094D" + consonantNextToWrongEe;
      result = result.replace(charToReplace, "\u094D" + consonantNextToWrongEe + "\u093F");
      positionOfWrongEe = result.indexOf("\u093F\u094D", positionOfWrongEe + 2);
    }
    const setOfMatras = "\u093E \u093F \u0940 \u0941 \u0942 \u0943 \u0947 \u0948 \u094B \u094C \u0902 : \u0901 \u0945";
    let positionOfReph = result.indexOf("{");
    while (positionOfReph > 0) {
      let probablePositionOfHalfR = positionOfReph - 1;
      let charAtProbablePositionOfHalfR = result.charAt(probablePositionOfHalfR);
      while (setOfMatras.includes(charAtProbablePositionOfHalfR)) {
        probablePositionOfHalfR = probablePositionOfHalfR - 1;
        charAtProbablePositionOfHalfR = result.charAt(probablePositionOfHalfR);
      }
      let charToConvert = result.substr(probablePositionOfHalfR, positionOfReph - probablePositionOfHalfR);
      let newReplacementString = "\u0930\u094D" + charToConvert;
      let charToReplace = charToConvert + "{";
      result = result.replace(charToReplace, newReplacementString);
      positionOfReph = result.indexOf("{");
    }
    result = result.replace(/=/g, ".").replace(/_/g, ")").replace(/Ö/g, "=").replace(/Ù/g, ";").replace(/…/g, "\u2018").replace(/Ú/g, "\u2019").replace(/Û/g, "!").replace(/Ü/g, "%").replace(/æ/g, "\u201C").replace(/Æ/g, "\u201D").replace(/±/g, "+").replace(/-/g, "(").replace(/</g, "?");
  }
  return result;
};
var convertToUnicode = (textToConvert) => {
  const symbolsToReplace = [
    "\xE7",
    "\u02DC",
    ".",
    "'m",
    "]m",
    "Fmf",
    "Fm",
    ")",
    "!",
    "@",
    "#",
    "$",
    "%",
    "^",
    "&",
    "*",
    "(",
    "k|m",
    "em",
    "km",
    "Qm",
    "qm",
    "Nf",
    "\xA1",
    "\xA2",
    "1",
    "2",
    "4",
    ">",
    "?",
    "B",
    "I",
    "Q",
    "\xDF",
    "q",
    "\u201E",
    "\u2039",
    "\u2022",
    "\u203A",
    "\xA7",
    "\xB0",
    "\xB6",
    "\xBF",
    "\xC5",
    "\xCB",
    "\xCC",
    "\xCD",
    "\xCE",
    "\xDD",
    "\xE5",
    "6\xAB",
    "7\xAB",
    "8\xAB",
    "9\xAB",
    "\xD8",
    "|",
    "8\xDE",
    "9\xDE",
    "S",
    "s",
    "V",
    "v",
    "U",
    "u",
    "\xA3",
    "3",
    "\xAA",
    "R",
    "r",
    "5",
    "H",
    "h",
    "\u2030",
    "\xB4",
    "~",
    "`",
    "6",
    "7",
    "8",
    "9",
    "0",
    "T",
    "t",
    "Y",
    "y",
    "b",
    "W",
    "w",
    "G",
    "g",
    "K",
    "k",
    "\u02C6",
    "A",
    "a",
    "E",
    "e",
    "D",
    "d",
    "o",
    "/",
    "N",
    "n",
    "J",
    "j",
    "Z",
    "z",
    "i",
    ":",
    ";",
    "X",
    "x",
    "cf\u2018",
    "c\u2018f",
    "cf}",
    "cf]",
    "cf",
    "c",
    "O{",
    "O",
    "pm",
    "p",
    "C",
    "P]",
    "P",
    "f\u2018",
    '"',
    "'",
    "+",
    "f",
    "[",
    "\\",
    "]",
    "}",
    "F",
    "L",
    "M",
    "\u094D\u093E",
    "\u094D\u094B",
    "\u094D\u094C",
    "\u0905\u094B",
    "\u0905\u093E",
    "\u0906\u0948",
    "\u0906\u0947",
    "\u093E\u094B",
    "\u093E\u0945",
    "\u093E\u094B",
    "\u0902\u0941",
    "\u0947\u0947",
    "\u0905\u0948",
    "\u093E\u094B",
    "\u0905\u0947",
    "\u0902\u093E",
    "\u0905\u0945",
    "\u093E\u0948",
    "\u0948\u093E",
    "\u0902\u0943",
    "\u0901\u093E",
    "\u0901\u0942",
    "\u0947\u093E",
    "\u0902\u0947"
  ];
  const correspondingUnicodeSymbols = [
    "\u0950",
    "\u093D",
    "\u0964",
    "m'",
    "m]",
    "mfF",
    "mF",
    "\u0966",
    "\u0967",
    "\u0968",
    "\u0969",
    "\u096A",
    "\u096B",
    "\u096C",
    "\u096D",
    "\u096E",
    "\u096F",
    "\u092B\u094D\u0930",
    "\u091D",
    "\u092B",
    "\u0915\u094D\u0924",
    "\u0915\u094D\u0930",
    "\u0932",
    "\u091C\u094D\u091E\u094D",
    "\u0926\u094D\u0918",
    "\u091C\u094D\u091E",
    "\u0926\u094D\u0926",
    "\u0926\u094D\u0927",
    "\u0936\u094D\u0930",
    "\u0930\u0941",
    "\u0926\u094D\u092F",
    "\u0915\u094D\u0937\u094D",
    "\u0924\u094D\u0924",
    "\u0926\u094D\u092E",
    "\u0924\u094D\u0930",
    "\u0927\u094D\u0930",
    "\u0919\u094D\u0918",
    "\u0921\u094D\u0921",
    "\u0926\u094D\u0930",
    "\u091F\u094D\u091F",
    "\u0921\u094D\u0922",
    "\u0920\u094D\u0920",
    "\u0930\u0942",
    "\u0939\u0943",
    "\u0919\u094D\u0917",
    "\u0924\u094D\u0930",
    "\u0919\u094D\u0915",
    "\u0919\u094D\u0916",
    "\u091F\u094D\u0920",
    "\u0926\u094D\u0935",
    "\u091F\u094D\u0930",
    "\u0920\u094D\u0930",
    "\u0921\u094D\u0930",
    "\u0922\u094D\u0930",
    "\u094D\u092F",
    "\u094D\u0930",
    "\u095C",
    "\u095D",
    "\u0915\u094D",
    "\u0915",
    "\u0916\u094D",
    "\u0916",
    "\u0917\u094D",
    "\u0917",
    "\u0918\u094D",
    "\u0918",
    "\u0919",
    "\u091A\u094D",
    "\u091A",
    "\u091B",
    "\u091C\u094D",
    "\u091C",
    "\u091D\u094D",
    "\u091D",
    "\u091E\u094D",
    "\u091E",
    "\u091F",
    "\u0920",
    "\u0921",
    "\u0922",
    "\u0923\u094D",
    "\u0924\u094D",
    "\u0924",
    "\u0925\u094D",
    "\u0925",
    "\u0926",
    "\u0927\u094D",
    "\u0927",
    "\u0928\u094D",
    "\u0928",
    "\u092A\u094D",
    "\u092A",
    "\u092B\u094D",
    "\u092C\u094D",
    "\u092C",
    "\u092D\u094D",
    "\u092D",
    "\u092E\u094D",
    "\u092E",
    "\u092F",
    "\u0930",
    "\u0932\u094D",
    "\u0932",
    "\u0935\u094D",
    "\u0935",
    "\u0936\u094D",
    "\u0936",
    "\u0937\u094D",
    "\u0938\u094D",
    "\u0938",
    "\u0939\u094D",
    "\u0939",
    "\u0911",
    "\u0911",
    "\u0914",
    "\u0913",
    "\u0906",
    "\u0905",
    "\u0908",
    "\u0907",
    "\u090A",
    "\u0909",
    "\u090B",
    "\u0910",
    "\u090F",
    "\u0949",
    "\u0942",
    "\u0941",
    "\u0902",
    "\u093E",
    "\u0943",
    "\u094D",
    "\u0947",
    "\u0948",
    "\u0901",
    "\u0940",
    "\u0903",
    "",
    "\u0947",
    "\u0948",
    "\u0913",
    "\u0906",
    "\u0914",
    "\u0913",
    "\u094B",
    "\u0949",
    "\u094B",
    "\u0941\u0902",
    "\u0947",
    "\u0905\u200D\u0948",
    "\u094B",
    "\u0905\u200D\u0947",
    "\u093E\u0902",
    "\u0905\u200D\u0945",
    "\u094C",
    "\u094C",
    "\u0943\u0902",
    "\u093E\u0901",
    "\u0942\u0901",
    "\u094B",
    "\u0947\u0902"
  ];
  const symbolCount = symbolsToReplace.length;
  return replaceSymbols2(textToConvert, symbolCount, symbolsToReplace, correspondingUnicodeSymbols);
};
var unicode_default = convertToUnicode;

// src/index.ts
var index_default = nepaliInput;
export {
  NepaliInputManager,
  unicode_default as convertToUnicode,
  index_default as default,
  nepaliInput,
  preeti_default as preetiToUnicode
};

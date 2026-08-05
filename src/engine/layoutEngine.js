import { measureText } from "./textMeasure";

// ==========================================
// Typivo Layout Engine
// Version : 3.1
// ==========================================

export const layoutState = {
  words: [],
  visibleWords: [],
  visibleLines: [],
  currentLine: 0,
  startIndex: 0,
  endIndex: 0,
  maxVisibleLines: 3,
  animationRunning: false
};

// ==========================================
// Create Layout
// ==========================================

export function createLayout(words) {
  return {
    ...layoutState,
    words
  };
}

// ==========================================
// Update Window
// ==========================================

export function updateVisibleWindow(
  state,
  visibleWords,
  visibleLines,
  endIndex
) {
  return {
    ...state,
    visibleWords,
    visibleLines,
    endIndex
  };
}

// ==========================================
// Slide Window
// ==========================================

export function slideWindow(
  state,
  nextStartIndex
) {
  return {
    ...state,
    startIndex: nextStartIndex,
    animationRunning: true
  };
}

// ==========================================
// Build Visible Window
// ==========================================

export function buildVisibleWindow(
  words,
  startIndex,
  boxWidth,
  font
) {

  const allLines = buildLines(
    words.slice(startIndex),
    boxWidth,
    font
  );

  // ONLY 3 LINES
  const visibleLines = allLines.slice(0, 3);

  const visibleWords = visibleLines.flat();

  return {

    visibleWords,

    visibleLines,

    startIndex,

    endIndex:
      startIndex +
      visibleWords.length -
      1

  };

}

// ==========================================
// Build Lines
// ==========================================

export function buildLines(
  words,
  boxWidth,
  font
) {

  const lines = [];

  let currentLine = [];
  let currentWidth = 0;

  words.forEach((word) => {

    const width = measureText(
      word.text + " ",
      font
    );

    if (
      currentWidth + width > boxWidth &&
      currentLine.length > 0
    ) {

      lines.push(currentLine);

      currentLine = [];
      currentWidth = 0;

    }

    currentLine.push(word);

    currentWidth += width;

  });

  if (currentLine.length) {
    lines.push(currentLine);
  }

  return lines;

}

// ==========================================
// Count Visible Words
// ==========================================

export function countVisibleWords(lines) {

  let total = 0;

  lines.forEach((line) => {
    total += line.length;
  });

  return total;

}

// ==========================================
// Get Current Line
// ==========================================

export function getCurrentLine(
  visibleLines,
  currentWordIndex,
  startIndex
) {

  let count = startIndex;

  for (let i = 0; i < visibleLines.length; i++) {

    if (
      currentWordIndex >= count &&
      currentWordIndex <
        count + visibleLines[i].length
    ) {
      return i;
    }

    count += visibleLines[i].length;

  }

  return 0;

}

// ==========================================
// Slide Trigger
// ==========================================

export function shouldSlideWindow(
  visibleLines,
  currentWordIndex,
  startIndex
) {

  const currentLine = getCurrentLine(
    visibleLines,
    currentWordIndex,
    startIndex
  );

  // Slide after finishing visible line 2
  return currentLine >= 2;

}

// ==========================================
// Next Window Start
// ==========================================

export function getNextWindowStart(
  visibleLines,
  startIndex
) {

  if (!visibleLines.length) {
    return startIndex;
  }

  // Remove first visible line
  return (
    startIndex +
    visibleLines[0].length
  );

}

// ==========================================
// Clamp Index
// ==========================================

export function clampIndex(
  index,
  words
) {

  if (index < 0) return 0;

  if (index >= words.length) {
    return words.length - 1;
  }

  return index;

}
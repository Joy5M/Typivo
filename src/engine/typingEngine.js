// ==========================================
// Typivo Typing Engine
// Version : 1.0
// ==========================================

// ==========================================
// Create Typing State
// ==========================================

export function createTypingState() {

  return {

    currentWord: 0,

    currentChar: 0,

    input: "",

    typedChars: 0,

    correctChars: 0,

    wrongChars: 0,

    extraChars: 0,

    missingChars: 0,

    errors: 0,

    started: false,

    finished: false

  };

}

// ==========================================
// Get Current Word
// ==========================================

export function getCurrentWord(
  state,
  words
) {

  return words[state.currentWord];

}

// ==========================================
// Get Current Character
// ==========================================

export function getCurrentCharacter(
  state,
  words
) {

  const word = getCurrentWord(
    state,
    words
  );

  if (!word) {

    return null;

  }

  return word.text[state.currentChar];

}

// ==========================================
// Is Word Finished
// ==========================================

export function isWordFinished(
  state,
  words
) {

  const word = getCurrentWord(
    state,
    words
  );

  if (!word) {

    return true;

  }

  return (
    state.currentChar >=
    word.text.length
  );

}
// ==========================================
// Move Next Word
// ==========================================

export function moveNextWord(
  state
) {

  return {

    ...state,

    currentWord:
      state.currentWord + 1,

    currentChar: 0,

    input: ""

  };

}

// ==========================================
// Move Previous Word
// ==========================================

export function movePreviousWord(
  state
) {

  return {

    ...state,

    currentWord: Math.max(
      0,
      state.currentWord - 1
    ),

    currentChar: 0,

    input: ""

  };

}

// ==========================================
// Start Typing
// ==========================================

export function startTyping(
  state
) {

  if (state.started) {

    return state;

  }

  return {

    ...state,

    started: true

  };

}

// ==========================================
// Finish Typing
// ==========================================

export function finishTyping(
  state
) {

  return {

    ...state,

    finished: true

  };

}
// ==========================================
// Handle Character
// ==========================================

export function handleCharacter(
  state,
  character,
  words
) {

  let nextState = startTyping(state);

  const word = getCurrentWord(
    nextState,
    words
  );

  if (!word) {
    return nextState;
  }

  const expectedChar =
    word.text[nextState.currentChar];

  const isCorrect =
    character === expectedChar;

  return {

    ...nextState,

    input:
      nextState.input + character,

    currentChar:
      nextState.currentChar + 1,

    typedChars:
      nextState.typedChars + 1,

    correctChars:
      isCorrect
        ? nextState.correctChars + 1
        : nextState.correctChars,

    wrongChars:
      isCorrect
        ? nextState.wrongChars
        : nextState.wrongChars + 1

  };

}

// ==========================================
// Handle Backspace
// ==========================================

export function handleBackspace(
  state
) {

  if (
    state.currentChar === 0 &&
    state.input.length === 0
  ) {

    return state;

  }

  return {

    ...state,

    input:
      state.input.slice(0, -1),

    currentChar:
      Math.max(
        0,
        state.currentChar - 1
      )

  };

}
// ==========================================
// Handle Space
// ==========================================

export function handleSpace(
  state,
  words
) {

  const word =
    getCurrentWord(state, words);

  if (!word) {

    return state;

  }

  let nextState = {

    ...state

  };

  // Missing Character Count

  if (
    state.currentChar <
    word.text.length
  ) {

    nextState = {

      ...nextState,

      missingChars:
        nextState.missingChars +
        (
          word.text.length -
          state.currentChar
        ),

      errors:
        nextState.errors + 1

    };

  }

  return moveNextWord(
    nextState
  );

}

// ==========================================
// Is Typing Finished
// ==========================================

export function isTypingFinished(
  state,
  words
) {

  return (
    state.currentWord >=
    words.length
  );

}

// ==========================================
// Reset Typing
// ==========================================

export function resetTyping() {

  return createTypingState();

}
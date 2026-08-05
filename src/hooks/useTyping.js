import { useMemo, useState } from "react";

import { buildVisibleWindow } from "../engine/layoutEngine";

import {
  createTypingState
} from "../engine/typingEngine";

export function useTyping(words) {

  // ==========================
  // Typing State
  // ==========================

  const [typingState, setTypingState] =
    useState(
      createTypingState()
    );

  // ==========================
  // Window State
  // ==========================

  const [windowStart, setWindowStart] =
    useState(0);

  // ==========================
  // Visible Window
  // ==========================

  const windowData = useMemo(() => {

    return buildVisibleWindow(

      words,

      windowStart,

      900,

      "500 30px JetBrains Mono"

    );

  }, [

    words,

    windowStart

  ]);

  // ==========================
  // Return
  // ==========================

  return {

    typingState,

    setTypingState,

    windowStart,

    setWindowStart,

    visibleWords:
      windowData.visibleWords,

    visibleLines:
      windowData.visibleLines

  };

}
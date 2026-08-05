import { useEffect, useMemo, useRef, useState } from "react";
import "../styles/typingarea.css";
import { generateWords } from "../engine/wordGenerator";

import {
  buildVisibleWindow,
  shouldSlideWindow,
  getNextWindowStart
} from "../engine/layoutEngine";

function TypingArea() {

  // ==========================================
  // REFS
  // ==========================================

  const inputRef = useRef(null);

  // ==========================================
  // WORD BANK
  // ==========================================

  const [words] = useState(() =>
    generateWords(500).map((word, index) => ({
      id: index,
      text: word,
      status: "pending"
    }))
  );

  // ==========================================
  // STATES
  // ==========================================

  const [currentWord, setCurrentWord] = useState(0);

  const [input, setInput] = useState("");

  const [windowStart, setWindowStart] =
    useState(0);

  // ==========================================
  // WINDOW ENGINE
  // ==========================================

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

  const visibleWords =
    windowData.visibleWords;

  const visibleLines =
    windowData.visibleLines;

  // ==========================================
  // AUTO FOCUS
  // ==========================================

  useEffect(() => {

    inputRef.current?.focus();

    const focus = () => {

      inputRef.current?.focus();

    };

    window.addEventListener(
      "click",
      focus
    );

    return () => {

      window.removeEventListener(
        "click",
        focus
      );

    };

  }, []);

  // ==========================================
  // INPUT
  // ==========================================

  const handleChange = (e) => {

    const value = e.target.value;
        // Space Press
    if (value.endsWith(" ")) {

      const typedWord = value.trim();

      // পরে এখানে Accuracy / Error Check হবে

      const nextWord = currentWord + 1;

      setCurrentWord(nextWord);

      // ==========================
      // WINDOW SLIDE
      // ==========================

      if (
        shouldSlideWindow(
          visibleLines,
          nextWord,
          windowStart
        )
      ) {

        const nextStart =
          getNextWindowStart(
            visibleLines,
            windowStart
          );

        setWindowStart(nextStart);

      }

      setInput("");

      return;

    }

    setInput(value);

  };

  // ==========================================
  // RENDER
  // ==========================================

  return (

    <section className="typing-area">

     <div className="typing-window">

  <div className="typing-text">

    {visibleWords.map((word, index) => {

            const wordIndex = windowStart + index;

            return (

              <span
                key={word.id}
                className="word"
              >

                {word.text.split("").map((char, charIndex) => {

                  let className = "char";

                  if (wordIndex === currentWord) {

                    if (charIndex < input.length) {

                      className =
                        input[charIndex] === char
                          ? "char correct"
                          : "char incorrect";

                    }

                  }

                  return (

                    <span
                      key={charIndex}
                      className={className}
                    >

                      {wordIndex === currentWord &&
                        charIndex === input.length && (
                          <span className="cursor"></span>
                        )}

                      {char}

                    </span>

                  );

                })}

                <span className="space">&nbsp;</span>

              </span>

            );

          })}

        </div>

      </div>

      <input
        ref={inputRef}
        className="hidden-input"
        value={input}
        onChange={handleChange}
        autoFocus
        autoComplete="off"
        spellCheck={false}
      />

      <div className="stats">

        <div className="stat-card">
          <div className="stat-title">WPM</div>
          <div className="stat-value">0</div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Accuracy</div>
          <div className="stat-value">100%</div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Errors</div>
          <div className="stat-value">0</div>
        </div>

        <div className="stat-card">
          <div className="stat-title">Typed</div>
          <div className="stat-value">
            {currentWord}
          </div>
        </div>

      </div>

    </section>

  );

}

export default TypingArea;
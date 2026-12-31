"use client";

import { MotionValue, useMotionValueEvent } from "motion/react";
import { FC, useRef } from "react";

interface LitHeadlineProps {
  /** Use \n to force a new line. */
  text: string;
  /** How far across the headline the light has travelled, in percent. */
  wipe: MotionValue<number>;
  as?: "h1" | "h2";
  className?: string;
  /** Called once the light has reached every letter. */
  onLit?: () => void;
}

/** How wide the soft edge of the light is, in percent of the headline. */
const EDGE = 26;

/** Letters start thin and dim, then turn heavy and bright as light passes. */
const LitHeadline: FC<LitHeadlineProps> = ({
  text,
  wipe,
  as: Tag = "h1",
  className = "",
  onLit,
}) => {
  const heading = useRef<HTMLHeadingElement>(null);
  const letters = useRef<{ element: HTMLElement; position: number }[]>([]);

  const measure = () => {
    const box = heading.current;
    if (!box) return;
    letters.current = [
      ...box.querySelectorAll<HTMLElement>("[data-word]"),
    ].flatMap((word) => {
      const spans = [...word.querySelectorAll<HTMLElement>("[data-letter]")];
      return spans.map((element, index) => ({
        element,
        position:
          ((word.offsetLeft + (word.offsetWidth * index) / spans.length) /
            box.offsetWidth) *
          100,
      }));
    });
  };

  useMotionValueEvent(wipe, "change", (value) => {
    if (!letters.current.length) measure();
    let dimmest = 1;
    letters.current.forEach(({ element, position }) => {
      const lit = Math.min(1, Math.max(0, (value + EDGE - position) / EDGE));
      dimmest = Math.min(dimmest, lit);
      element.style.setProperty("--lit", lit.toFixed(3));
    });
    if (letters.current.length && dimmest === 1) onLit?.();
  });

  return (
    <Tag ref={heading} className={`relative ${className}`}>
      <span className="sr-only">{text.replace("\n", " ")}</span>
      {text.split("\n").map((line) => (
        <span key={line} aria-hidden className="block">
          {line.split(" ").map((word, index) => (
            <span
              key={index}
              data-word
              className="mr-[0.24em] inline-grid whitespace-nowrap last:mr-0"
            >
              {/* Holds the full-weight width so lines never jump. */}
              <span className="invisible [grid-area:1/1]">{word}</span>
              <span className="[grid-area:1/1]">
                {[...word].map((letter, letterIndex) => (
                  <span key={letterIndex} data-letter className="lit-letter">
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
};

export default LitHeadline;

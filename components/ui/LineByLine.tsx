"use client";

import { inView } from "motion/react";
import { FC, ReactNode, useEffect, useRef } from "react";
import { slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

const EASE = [0.25, 0.1, 0.25, 1] as const;

/** `gap` is the seconds between one line starting and the next. */
const MOVES = {
  left: {
    gap: 0.08,
    text: { from: "-15px 0", duration: 0.35 },
    heading: { from: "-20px 0", duration: 0.4 },
  },
  below: {
    gap: 0.1,
    text: { from: "0 32px", duration: 0.8 },
    heading: { from: "0 32px", duration: 0.8 },
  },
};

/** Text inside a LineGroup. Hidden until its line slides in. */
export const Lines: FC<{ children: string }> = ({ children }) =>
  children.split(" ").map((word, index) => (
    <span key={index}>
      <span
        data-word
        className="inline-block opacity-0 motion-reduce:opacity-100"
      >
        {word}
      </span>{" "}
    </span>
  ));

interface LineGroupProps {
  children: ReactNode;
  className?: string;
}

/** A block of text, such as a column, that starts when it is scrolled to. */
export const LineGroup: FC<LineGroupProps> = ({ children, className }) => (
  <div data-line-group className={className}>
    {children}
  </div>
);

interface LineByLineProps {
  children: ReactNode;
  className?: string;
  /** Set to false to hold everything back, such as until a title is lit. */
  ready?: boolean;
  /** Seconds to wait before the first line. */
  delay?: number;
  from?: keyof typeof MOVES;
}

/**
 * Slides the Lines in each LineGroup into place, one line at a time.
 * Each group follows on from the last line of the group before.
 */
const LineByLine: FC<LineByLineProps> = ({
  children,
  className,
  ready = true,
  delay = 0,
  from = "left",
}) => {
  const box = useRef<HTMLDivElement>(null);
  const calm = useCalmMotion();

  useEffect(() => {
    if (calm || !ready || !box.current) return;
    const groups = [...box.current.querySelectorAll("[data-line-group]")].map(
      (group) => [...group.querySelectorAll<HTMLElement>("[data-word]")],
    );
    const { gap, text, heading } = MOVES[from];
    let start = 0;
    return inView(
      groups.map(([firstWord]) => firstWord),
      (firstWord) => {
        const now = performance.now() / 1000;
        start = Math.max(now + delay, start);

        // Words with the same top edge are on the same line, however the
        // text wraps, so they move together.
        let line: number | undefined;
        groups
          .find((words) => words[0] === firstWord)
          ?.forEach((word) => {
            if (word.offsetTop !== line) {
              line = word.offsetTop;
              start += gap;
            }
            slideIn(word, {
              ...(word.closest("h2, h3") ? heading : text),
              delay: start - now,
              ease: EASE,
            });
          });
      },
      { margin: "0px 0px -8% 0px" },
    );
  }, [calm, delay, from, ready]);

  return (
    <div ref={box} className={className}>
      {children}
    </div>
  );
};

export default LineByLine;

"use client";

import { inView } from "motion/react";
import { FC, useEffect, useRef } from "react";
import { play } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

interface RisingWordsProps {
  children: string;
  /** Set to false to hold it back, such as until its panel has arrived. */
  ready?: boolean;
}

/** Project names: each word rises into place from behind a hidden edge. */
const RisingWords: FC<RisingWordsProps> = ({ children, ready = true }) => {
  const box = useRef<HTMLSpanElement>(null);
  const calm = useCalmMotion();

  useEffect(() => {
    if (calm || !ready || !box.current) return;
    return inView(
      box.current,
      (element) => {
        element.querySelectorAll<HTMLElement>("[data-rise]").forEach((word) =>
          play(word, {
            from: { translate: "0 135%" },
            to: { translate: "0 0" },
            duration: 1.1,
            delay: 0,
            ease: [0.2, 0.7, 0.2, 1],
          }),
        );
      },
      { margin: "0px 0px -8% 0px" },
    );
  }, [calm, ready]);

  return (
    <span ref={box} className="block">
      {children.split(" ").map((word, index) => (
        <span key={index}>
          {/* Hides the word until it rises past the bottom edge. */}
          <span className="inline-block [clip-path:inset(-0.2em)]">
            <span
              data-rise
              className="inline-block translate-y-[135%] motion-reduce:translate-y-0"
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </span>
  );
};

export default RisingWords;

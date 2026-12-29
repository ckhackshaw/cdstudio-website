"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
import { steps } from "@/lib/about";

/**
 * A line of light travels down as the page scrolls and switches on each step
 * as it arrives. The line never goes back, so steps stay lit once passed.
 */
const ProcessSteps = () => {
  const list = useRef<HTMLOListElement>(null);
  const [litCount, setLitCount] = useState(0);
  const reached = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.6", "end 0.6"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!list.current || progress <= reached.get()) return;
    reached.set(progress);
    const depth = progress * list.current.offsetHeight;
    const names = [...list.current.querySelectorAll<HTMLElement>("h3")];
    setLitCount(
      names.filter((name) => {
        const step = name.closest("li");
        return step && step.offsetTop + name.offsetHeight / 2 <= depth;
      }).length,
    );
  });

  const lightTop = useTransform(reached, [0, 1], ["0%", "100%"]);
  const lightOpacity = useTransform(reached, [0, 0.03], [0, 0.7]);

  return (
    <ol
      ref={list}
      className="relative mt-14 flex flex-col gap-14 pl-8 md:mt-20 md:gap-24 md:pl-24"
    >
      <motion.span
        aria-hidden
        style={{ top: lightTop, opacity: lightOpacity }}
        className="glow absolute left-px size-85 -translate-1/2 md:size-120"
      />
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-0.5 bg-foreground/20"
      />
      <motion.span
        aria-hidden
        style={{ scaleY: reached }}
        className="absolute inset-y-0 left-0 w-0.5 origin-top bg-accent"
      />
      {steps.map(({ name, text }, index) => {
        const lit = index < litCount;
        return (
          <li key={name} className="relative">
            <h3
              className={`type-statement transition-[font-weight,opacity] duration-700 motion-reduce:transition-none ${
                lit ? "" : "font-extralight opacity-40"
              }`}
            >
              {name}
            </h3>
            {/* Keeps its space while hidden, so nothing moves. */}
            <p
              className={`type-body mt-3 min-h-[2lh] max-w-170 transition-opacity duration-700 md:mt-5 md:min-h-0 ${
                lit ? "" : "opacity-0"
              }`}
            >
              {text}
            </p>
          </li>
        );
      })}
    </ol>
  );
};

export default ProcessSteps;

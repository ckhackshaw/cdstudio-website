"use client";

import {
  animate,
  inView,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { FC, useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import GrowingGlow from "@/components/ui/GrowingGlow";
import { useCalmMotion } from "@/lib/useCalmMotion";

const LEAD =
  "From start-ups to global brands, we create work that drives engagement and builds".split(
    " ",
  );
const HIGHLIGHT = ["meaningful", "connections."];

/** Seconds between one line starting and the next, and for each to land. */
const STAGGER = 0.25;
const DURATION = 0.9;
const EASE = [0.25, 0.1, 0.25, 1] as const;

/** Hidden until its turn. The space keeps normal line breaks. */
const Word: FC<{ children: string; className?: string }> = ({
  children,
  className = "",
}) => (
  <>
    <span
      data-reveal
      className={`inline-block opacity-0 motion-reduce:opacity-100 ${className}`}
    >
      {children}
    </span>{" "}
  </>
);

/** Slides up line by line, then its last words fill with colour on scroll. */
const About = () => {
  const calm = useCalmMotion();
  const content = useRef<HTMLDivElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: highlight,
    offset: ["start 0.7", "end 0.35"],
  });
  // Starts below zero so the soft edge is out of sight at first.
  const scrolled = useTransform(scrollYProgress, [0, 1], [-12, 100]);
  // Holds the colour back until the words it fills have landed.
  const limit = useMotionValue(-12);
  const level = useTransform(() => Math.min(scrolled.get(), limit.get()));
  const rise = useMotionTemplate`${level}%`;

  // Lines join one queue as they are scrolled to, so they always arrive one
  // after another, with the button last. Words with the same top edge are on
  // the same line, however the text wraps, and move together.
  useEffect(() => {
    if (calm || !content.current) return;
    let line: number | undefined;
    let start = 0;
    return inView(
      content.current.querySelectorAll("[data-reveal]"),
      (item) => {
        const now = performance.now() / 1000;
        const top = (item as HTMLElement).offsetTop;
        if (top !== line) {
          line = top;
          start = Math.max(now, start + STAGGER);
        }
        const delay = Math.max(0, start - now);
        animate(
          item,
          { opacity: [0, 1], y: ["1.25em", "0em"] },
          { duration: DURATION, delay, ease: EASE },
        );
        if (item === highlight.current?.lastElementChild) {
          animate(limit, 100, {
            duration: DURATION,
            delay: delay + DURATION * 0.7,
            ease: EASE,
          });
        }
      },
      { margin: "0px 0px -8% 0px" },
    );
  }, [calm, limit]);

  return (
    <section className="relative overflow-hidden pt-32 pb-40 md:flex md:min-h-225 md:items-center md:py-30">
      <GrowingGlow>
        <div className="glow absolute right-[-21.25rem] bottom-[-10rem] h-165 w-180 opacity-50 md:right-[-36.25rem] md:bottom-[-23.75rem] md:h-245 md:w-320" />
      </GrowingGlow>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-35 bg-linear-to-b from-transparent to-background md:h-50"
      />
      <div
        ref={content}
        className="relative mx-auto flex w-full max-w-400 flex-col items-start gap-10 px-6 md:gap-14 md:px-8"
      >
        <h2 className="type-statement">
          {LEAD.map((word, index) => (
            <Word key={index}>{word}</Word>
          ))}
          <motion.span
            ref={highlight}
            style={{ "--rise": rise } as object}
            className="motion-reduce:[--rise:100%]!"
          >
            {HIGHLIGHT.map((word) => (
              // The padding stops the fill cutting off the tail of the g.
              <Word
                key={word}
                className="-mb-[0.15em] bg-linear-[to_top,var(--accent)_var(--rise),var(--foreground)_calc(var(--rise)+12%)] bg-clip-text pb-[0.15em] text-transparent"
              >
                {word}
              </Word>
            ))}
          </motion.span>
        </h2>
        <div data-reveal className="opacity-0 motion-reduce:opacity-100">
          <Button href="/about">About us</Button>
        </div>
      </div>
    </section>
  );
};

export default About;

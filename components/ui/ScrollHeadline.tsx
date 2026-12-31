"use client";

import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { Children, FC, ReactNode, RefObject, useRef, useState } from "react";
import LitHeadline from "./LitHeadline";
import Reveal from "./Reveal";

interface ScrollHeadlineProps {
  text: string;
  className?: string;
  /**
   * Each child fades in from the left, one after another, once the light has
   * crossed the heading.
   */
  children?: ReactNode;
  /** For a heading that is held still: the section it is held in. */
  track?: RefObject<HTMLElement | null>;
}

/** A section heading that lights up as it scrolls into view. */
const ScrollHeadline: FC<ScrollHeadlineProps> = ({
  text,
  className = "",
  children,
  track,
}) => {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track ?? box,
    offset: ["start 0.95", "start 0.55"],
  });
  const scrolled = useTransform(scrollYProgress, [0, 1], [-26, 100]);

  // On tall screens the last heading can reach the bottom of the page before
  // its light has finished, so the light carries on by itself.
  const { scrollYProgress: page } = useScroll();
  const finish = useMotionValue(-26);
  useMotionValueEvent(page, "change", (progress) => {
    if (progress > 0.995 && !finish.isAnimating() && finish.get() < 100) {
      animate(finish, 100, { duration: 1.2, ease: [0.45, 0, 0.2, 1] });
    }
  });
  const wipe = useTransform(() => Math.max(scrolled.get(), finish.get()));

  const [lit, setLit] = useState(false);

  return (
    <>
      <div ref={box}>
        <LitHeadline
          as="h2"
          text={text}
          wipe={wipe}
          onLit={() => setLit(true)}
          className={`max-md:text-balance ${className}`}
        />
      </div>
      {Children.toArray(children).map((child, index) => (
        <Reveal key={index} from="left" ready={lit} delay={index * 0.15}>
          {child}
        </Reveal>
      ))}
    </>
  );
};

export default ScrollHeadline;

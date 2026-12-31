"use client";

import { useScroll, useTransform } from "motion/react";
import { FC, ReactNode, useRef, useState } from "react";
import LitHeadline from "./LitHeadline";
import Reveal from "./Reveal";

interface ScrollHeadlineProps {
  text: string;
  className?: string;
  /** Fades in from the left once the light has crossed the heading. */
  children?: ReactNode;
}

/** A section heading that lights up as it scrolls into view. */
const ScrollHeadline: FC<ScrollHeadlineProps> = ({
  text,
  className = "",
  children,
}) => {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: box,
    offset: ["start 0.95", "start 0.55"],
  });
  const wipe = useTransform(scrollYProgress, [0, 1], [-26, 100]);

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
      {children && (
        <Reveal from="left" ready={lit}>
          {children}
        </Reveal>
      )}
    </>
  );
};

export default ScrollHeadline;

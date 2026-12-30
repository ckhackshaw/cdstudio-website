"use client";

import { useScroll, useTransform } from "motion/react";
import { FC, useRef } from "react";
import LitHeadline from "./LitHeadline";

interface ScrollHeadlineProps {
  text: string;
  className?: string;
}

/** A section heading that lights up as it scrolls into view. */
const ScrollHeadline: FC<ScrollHeadlineProps> = ({
  text,
  className = "",
}) => {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: box,
    offset: ["start 0.95", "start 0.55"],
  });
  const wipe = useTransform(scrollYProgress, [0, 1], [-26, 100]);

  return (
    <div ref={box}>
      <LitHeadline
        as="h2"
        text={text}
        wipe={wipe}
        className={`max-md:text-balance ${className}`}
      />
    </div>
  );
};

export default ScrollHeadline;

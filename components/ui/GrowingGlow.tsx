"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { FC, ReactNode, useRef } from "react";

/** Brings its glows up from nothing as the section scrolls into view. */
const GrowingGlow: FC<{ children: ReactNode }> = ({ children }) => {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: box,
    offset: ["start end", "center center"],
  });
  const opacity = useTransform(scrollYProgress, [0.1, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.1, 1], [0.6, 1]);

  return (
    <div
      ref={box}
      aria-hidden
      className="pointer-events-none absolute inset-0"
    >
      <motion.div style={{ opacity, scale }} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
};

export default GrowingGlow;

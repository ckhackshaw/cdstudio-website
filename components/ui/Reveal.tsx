"use client";

import { inView } from "motion/react";
import { FC, ReactNode, useEffect, useRef } from "react";
import { slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

const STARTS = {
  below: "0 48px",
  /** From further down, for a single large item. */
  deep: "0 140px",
  left: "-60px 0",
  right: "60px 0",
};

interface RevealProps {
  children: ReactNode;
  /** In seconds. */
  delay?: number;
  from?: keyof typeof STARTS;
  /** Set to false to hold it back, such as until a heading is lit. */
  ready?: boolean;
  /**
   * Starts as soon as any of it shows, rather than a little way up the screen.
   * For content at the end of the page, which can never scroll higher.
   */
  atPageEnd?: boolean;
  className?: string;
}

/** Fades and slides its content into place the first time it is seen. */
const Reveal: FC<RevealProps> = ({
  children,
  delay = 0,
  from = "below",
  ready = true,
  atPageEnd = false,
  className = "",
}) => {
  const box = useRef<HTMLDivElement>(null);
  const calm = useCalmMotion();

  useEffect(() => {
    if (calm || !ready || !box.current) return;
    return inView(
      box.current,
      (item) => {
        slideIn(item, {
          from: STARTS[from],
          duration: 0.9,
          delay,
          ease: [0.2, 0.7, 0.2, 1],
        });
      },
      { margin: atPageEnd ? "0px" : "0px 0px -12% 0px" },
    );
  }, [atPageEnd, calm, delay, from, ready]);

  return (
    <div
      ref={box}
      className={`opacity-0 motion-reduce:opacity-100 ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;

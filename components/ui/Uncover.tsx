"use client";

import { inView } from "motion/react";
import { FC, ReactNode, useEffect, useRef } from "react";
import { play } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

interface UncoverProps {
  /** Fills the box, so it needs no size of its own. */
  children: ReactNode;
  /** Sets the size of the box. */
  className?: string;
  /** How much of it has to be on screen first, from 0 to 1. */
  amount?: number | "some";
  /** In seconds. */
  delay?: number;
  /** Set to false to hold it back, such as until its panel has arrived. */
  ready?: boolean;
}

/** Uncovers an image from its bottom edge up while it settles into place. */
const Uncover: FC<UncoverProps> = ({
  children,
  className = "",
  amount = 0.35,
  delay = 0,
  ready = true,
}) => {
  // Watched instead of the image, which starts outside the box.
  const box = useRef<HTMLDivElement>(null);
  const calm = useCalmMotion();

  useEffect(() => {
    if (calm || !ready || !box.current) return;
    return inView(
      box.current,
      (element) => {
        const cover = element.firstElementChild as HTMLElement;
        const image = cover.firstElementChild as HTMLElement;
        const timing = {
          duration: 1.4,
          delay,
          ease: [0.2, 0.7, 0.2, 1] as const,
        };
        // The cover slides up while the image slides down inside it by the
        // same amount, so only the edge seems to move. Animating a clip-path
        // is simpler, but Chrome can leave the image blank after a fast scroll.
        play(cover, {
          from: { translate: "0 100%", opacity: "0" },
          to: { translate: "0 0", opacity: "1" },
          ...timing,
        });
        play(image, {
          from: { translate: "0 -100%", scale: "1.3" },
          to: { translate: "0 0", scale: "1" },
          ...timing,
        });
      },
      { amount },
    );
  }, [amount, calm, delay, ready]);

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 overflow-hidden opacity-0 motion-reduce:opacity-100">
        <div className="absolute inset-0">{children}</div>
      </div>
    </div>
  );
};

export default Uncover;

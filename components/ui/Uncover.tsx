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
  // Watched instead of the image, which is fully clipped at first.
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
        play(cover, {
          from: { clipPath: "inset(100% 0 0 0)", opacity: "0" },
          to: { clipPath: "inset(0 0 0 0)", opacity: "1" },
          ...timing,
        });
        play(image, { from: { scale: "1.3" }, to: { scale: "1" }, ...timing });
      },
      { amount },
    );
  }, [amount, calm, delay, ready]);

  return (
    <div ref={box} className={`relative ${className}`}>
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] opacity-0 [clip-path:inset(100%_0_0_0)] motion-reduce:opacity-100 motion-reduce:[clip-path:none]">
        <div className="absolute inset-0">{children}</div>
      </div>
    </div>
  );
};

export default Uncover;

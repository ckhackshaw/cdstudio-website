"use client";

import { animate, useMotionValue } from "motion/react";
import { FC, useEffect } from "react";
import LitHeadline from "./LitHeadline";

interface PageTitleProps {
  text: string;
  className?: string;
  /** Seconds before the light sets off. */
  delay?: number;
  /** Called once the light has crossed the whole title. */
  onLit?: () => void;
}

/** The main heading of an inner page. The light passes over it on load. */
const PageTitle: FC<PageTitleProps> = ({
  text,
  className = "type-headline",
  delay = 0.15,
  onLit,
}) => {
  const wipe = useMotionValue(-26);

  useEffect(() => {
    const sweep = animate(wipe, 100, {
      duration: 1.5,
      delay,
      ease: [0.45, 0, 0.2, 1],
    });
    return () => sweep.stop();
  }, [delay, wipe]);

  return (
    <LitHeadline
      text={text}
      wipe={wipe}
      onLit={onLit}
      className={className}
    />
  );
};

export default PageTitle;

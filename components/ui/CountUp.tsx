"use client";

import { animate, inView } from "motion/react";
import { FC, useEffect, useRef } from "react";
import { useCalmMotion } from "@/lib/useCalmMotion";

interface CountUpProps {
  /** A number with any unit after it, such as "12K" or "4.8". */
  value: string;
  /** In seconds. */
  delay?: number;
}

/** Counts up from zero the first time it is seen. */
const CountUp: FC<CountUpProps> = ({ value, delay = 0 }) => {
  const counter = useRef<HTMLSpanElement>(null);
  const calm = useCalmMotion();

  useEffect(() => {
    const element = counter.current;
    const [, digits, unit] = value.match(/^([\d.]+)(.*)$/) ?? [];
    if (calm || !element || !digits) return;

    const decimals = digits.split(".")[1]?.length ?? 0;
    const show = (amount: number) => {
      element.textContent = amount.toFixed(decimals) + unit;
    };
    show(0);

    let count: ReturnType<typeof animate> | undefined;
    const stop = inView(
      element,
      () => {
        count = animate(0, Number(digits), {
          duration: 1.8,
          delay,
          ease: [0.2, 0.7, 0.2, 1],
          onUpdate: show,
        });
      },
      { margin: "0px 0px -12% 0px" },
    );
    return () => {
      stop();
      count?.stop();
      element.textContent = value;
    };
  }, [calm, delay, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={counter} aria-hidden className="tabular-nums">
        {value}
      </span>
    </>
  );
};

export default CountUp;

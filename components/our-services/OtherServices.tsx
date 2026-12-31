"use client";

import { inView } from "motion/react";
import { useEffect, useRef } from "react";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import { otherServices } from "@/lib/services";
import { play, slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

/** Seconds between one row starting and the next. */
const ROW_GAP = 0.18;
const EASE = [0.2, 0.7, 0.2, 1] as const;

/** In each row, a line draws across, then the name and details fade up. */
const OtherServices = () => {
  const list = useRef<HTMLUListElement>(null);
  const calm = useCalmMotion();

  useEffect(() => {
    if (calm || !list.current) return;
    let start = 0;
    return inView(
      [...list.current.children],
      (row) => {
        const now = performance.now() / 1000;
        start = Math.max(now, start + ROW_GAP);
        const delay = start - now;
        play(row.querySelector<HTMLElement>("[data-line]")!, {
          from: { scale: "0 1" },
          to: { scale: "1 1" },
          duration: 1.2,
          delay,
          ease: EASE,
        });
        row.querySelectorAll("[data-part]").forEach((part, index) =>
          slideIn(part, {
            from: "0 32px",
            duration: 0.9,
            delay: delay + 0.3 + index * 0.1,
            ease: EASE,
          }),
        );
      },
      { margin: "0px 0px -10% 0px" },
    );
  }, [calm]);

  const part = {
    "data-part": true,
    className: "opacity-0 motion-reduce:opacity-100",
  };

  return (
    <section id="other-services" className="mx-auto w-full max-w-400 px-6 md:px-8 py-28 md:py-40">
      <ScrollHeadline text="Other services" className="type-statement" />
      <Reveal>
        <p className="type-body mt-4 max-w-95 md:mt-6">
          The things that keep your brand working after launch.
        </p>
      </Reveal>
      <ul ref={list} className="mt-12 md:mt-20">
        {otherServices.map(({ name, details }) => (
          <li
            key={name}
            className="relative grid gap-2 py-6 md:grid-cols-2 md:gap-12 md:py-8"
          >
            <span
              data-line
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-foreground/20 motion-reduce:scale-x-100"
            />
            <div {...part}>
              <h3 className="type-card">{name}</h3>
            </div>
            {typeof details === "string" ? (
              <div {...part}>
                <p className="type-body max-w-105">{details}</p>
              </div>
            ) : (
              <ul className="type-body grid gap-1 md:gap-2">
                {details.map((detail) => (
                  <li key={detail} {...part}>
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default OtherServices;

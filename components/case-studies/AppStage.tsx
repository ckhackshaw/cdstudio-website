"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { FC, useRef, useState } from "react";
import PhoneMockup from "@/components/ui/PhoneMockup";
import type { AppFeature } from "@/lib/caseStudies";

/**
 * The phone stays still while the page scrolls. Each feature lights up in
 * turn and the phone shows the matching screen.
 */
const AppStage: FC<{ features: AppFeature[] }> = ({ features }) => {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) =>
    setActive(
      Math.min(features.length - 1, Math.floor(progress * features.length)),
    ),
  );

  return (
    <div ref={track} style={{ height: `${100 + features.length * 60}svh` }}>
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col items-center justify-center gap-6 lg:top-0 lg:h-svh lg:flex-row lg:justify-between">
        <ul className="grid w-full lg:w-127.5 lg:shrink-0">
          {features.map(({ name, text }, index) => {
            const lit = index === active;
            return (
              <li
                key={name}
                className={`transition-opacity duration-500 max-lg:[grid-area:1/1] lg:py-5 ${
                  lit ? "" : "max-lg:opacity-0"
                }`}
              >
                <h3
                  className={`type-statement transition-[font-weight,opacity] duration-500 motion-reduce:transition-none ${
                    lit ? "" : "font-extralight opacity-40"
                  }`}
                >
                  {name}
                </h3>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${
                    lit
                      ? "grid-rows-[1fr]"
                      : "opacity-0 lg:grid-rows-[0fr]"
                  }`}
                >
                  <p className="type-body min-h-0 max-w-100 overflow-hidden">
                    <span className="block pt-3 lg:pt-4">{text}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="relative aspect-344/716 h-[min(30rem,calc(100svh-17rem))] shrink-0 lg:mr-16 lg:h-[min(44.75rem,calc(100svh-5rem))]">
          <div
            aria-hidden
            className="glow absolute top-1/2 left-1/2 size-160 -translate-1/2 opacity-25 [--glow-color:var(--study)] lg:size-270"
          />
          {features.map(({ screen }, index) => (
            <div
              key={screen}
              aria-hidden={index !== active}
              className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                index === active ? "" : "opacity-0"
              }`}
            >
              <PhoneMockup screen={screen} className="w-full" />
            </div>
          ))}
        </div>
        <div aria-hidden className="flex w-full gap-2 lg:hidden">
          {features.map(({ name }, index) => (
            <span
              key={name}
              className={`h-0.5 flex-1 transition-colors duration-500 ${
                index === active ? "bg-(--study)" : "bg-foreground/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppStage;

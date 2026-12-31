"use client";

import {
  inView,
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { FC, useEffect, useRef } from "react";
import PhoneMockup, { AppScreen } from "@/components/ui/PhoneMockup";
import { play } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

interface PhoneProps {
  screen: AppScreen;
  /** Moves the phone a little as the page scrolls. */
  y: MotionValue<string>;
  className: string;
}

const Phone: FC<PhoneProps> = ({ screen, y, className }) => (
  <motion.div
    data-phone
    style={{ y }}
    className={`absolute translate-y-[115%] motion-reduce:transform-none! motion-reduce:translate-y-0 ${className}`}
  >
    <PhoneMockup screen={screen} className="w-full" />
  </motion.div>
);

/**
 * Three phones on Original Flava yellow, or just one on small screens. The
 * middle one rises first, and moves a little further as the page scrolls.
 */
const AppScreens = () => {
  const panel = useRef<HTMLDivElement>(null);
  const calm = useCalmMotion();
  const { scrollYProgress } = useScroll({
    target: panel,
    offset: ["start end", "end start"],
  });
  const near = useTransform(scrollYProgress, [0, 1], ["9%", "0%"]);
  const far = useTransform(scrollYProgress, [0, 1], ["2%", "0%"]);

  useEffect(() => {
    if (calm || !panel.current) return;
    return inView(
      panel.current,
      (element) => {
        element
          .querySelectorAll<HTMLElement>("[data-phone]")
          .forEach((phone, index) =>
            play(phone, {
              from: { translate: "0 115%" },
              to: { translate: "0 0" },
              duration: 1.3,
              delay: [0.45, 0.75, 0.87][index],
              ease: [0.2, 0.7, 0.2, 1],
            }),
          );
      },
      { amount: 0.35 },
    );
  }, [calm]);

  return (
    <div ref={panel} className="absolute inset-0 overflow-hidden bg-[#f5b52e]">
      <Phone
        screen="shopping"
        y={near}
        className="top-[11%] left-[15%] w-[70%] md:top-[9%] md:left-[37.035%] md:w-[25.93%]"
      />
      <Phone
        screen="find"
        y={far}
        className="top-[19.35%] left-[6.67%] w-[25.93%] max-md:hidden"
      />
      <Phone
        screen="cook"
        y={far}
        className="top-[19.35%] right-[6.67%] w-[25.93%] max-md:hidden"
      />
    </div>
  );
};

export default AppScreens;

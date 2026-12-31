"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { FC, ReactNode, useRef } from "react";

interface SlidingPhoneProps {
  /** The large image the phone crosses. */
  image: ReactNode;
  phone: ReactNode;
}

/** A phone that crosses a large image, left to right, as the page scrolls. */
const SlidingPhone: FC<SlidingPhoneProps> = ({ image, phone }) => {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: box,
    offset: ["start 0.7", "end 0.7"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["-100%", "0%"]);

  return (
    <div ref={box} className="relative pb-41 md:pb-[9.5%]">
      {image}
      {/* As wide as the gap the phone has to cross, so it ends at the edge. */}
      <motion.div
        style={{ x }}
        className="pointer-events-none absolute bottom-0 left-0 w-[calc(100%-7.8125rem)] motion-reduce:transform-none! md:w-[76.2%]"
      >
        <div className="absolute bottom-0 left-full w-31.25 md:w-[31.23%]">
          {phone}
        </div>
      </motion.div>
    </div>
  );
};

export default SlidingPhone;

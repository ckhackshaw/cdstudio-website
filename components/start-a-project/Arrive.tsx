"use client";

import { motion, Variants } from "motion/react";
import { createContext, FC, ReactNode, useContext } from "react";

interface Arrival {
  /** 1 when moving forward through the steps, -1 when going back. */
  direction: number;
  /** True for the first step as the page opens, which is slower and softer. */
  opening: boolean;
}

export const ArrivalContext = createContext<Arrival>({
  direction: 1,
  opening: false,
});

/** For the step itself. Its parts arrive in turn, but it leaves as one. */
export const stepVariants: Variants = {
  start: {},
  still: ({ opening }: Arrival) => ({
    transition: { staggerChildren: opening ? 0.07 : 0.03 },
  }),
  leave: ({ direction }: Arrival) => ({
    x: direction * -40,
    opacity: 0,
    transition: { duration: 0.15, ease: "easeIn" },
  }),
};

const partVariants: Variants = {
  start: ({ direction, opening }: Arrival) =>
    opening ? { y: 32, opacity: 0 } : { x: direction * 40, opacity: 0 },
  still: ({ opening }: Arrival) => ({
    x: 0,
    y: 0,
    opacity: 1,
    transition: { duration: opening ? 0.7 : 0.35, ease: [0.2, 0.7, 0.2, 1] },
  }),
};

interface ArriveProps {
  children: ReactNode;
  className?: string;
}

/** One part of a step, such as a heading or a field. */
const Arrive: FC<ArriveProps> = ({ children, className }) => (
  <motion.div
    custom={useContext(ArrivalContext)}
    variants={partVariants}
    className={className}
  >
    {children}
  </motion.div>
);

export default Arrive;

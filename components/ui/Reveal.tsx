"use client";

import { motion } from "motion/react";
import { FC, ReactNode } from "react";

const HIDDEN = {
  below: { opacity: 0, y: 48 },
  left: { opacity: 0, x: -60 },
};

interface RevealProps {
  children: ReactNode;
  delay?: number;
  from?: keyof typeof HIDDEN;
  className?: string;
}

/** Fades and lifts its content into place the first time it is seen. */
const Reveal: FC<RevealProps> = ({
  children,
  delay = 0,
  from = "below",
  className,
}) => (
  <motion.div
    initial={HIDDEN[from]}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;

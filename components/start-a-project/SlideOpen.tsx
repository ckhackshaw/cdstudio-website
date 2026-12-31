"use client";

import { AnimatePresence, motion } from "motion/react";
import { FC, ReactNode } from "react";

/** Opens to make room for a message, and closes again when it is gone. */
const SlideOpen: FC<{ children?: ReactNode }> = ({ children }) => (
  <AnimatePresence initial={false}>
    {children && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        className="overflow-hidden"
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

export default SlideOpen;

"use client";

import { MotionConfig } from "motion/react";
import { FC, ReactNode } from "react";

/** Replaces movement with simple fades for visitors who ask for less motion. */
const MotionPreferences: FC<{ children: ReactNode }> = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionPreferences;

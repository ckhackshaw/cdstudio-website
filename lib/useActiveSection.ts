import { MotionValue, useMotionValue } from "motion/react";
import { useEffect, useState } from "react";

interface ActiveSection {
  /** The index of the last section to pass the upper part of the screen. */
  active: number;
  /** How far through all the sections the visitor is, from 0 to 1. */
  progress: MotionValue<number>;
}

/** Follows the scroll through a list of sections, given their ids in order. */
export const useActiveSection = (ids: string[]): ActiveSection => {
  const [active, setActive] = useState(0);
  const progress = useMotionValue(0);
  const key = ids.join(" ");

  useEffect(() => {
    const elements = key
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);

    const update = () => {
      const line = window.innerHeight * 0.4;
      const boxes = elements.map((element) => element.getBoundingClientRect());
      const passed = boxes.filter(({ top }) => top <= line).length;
      const current = Math.max(0, passed - 1);
      setActive(current);

      if (!boxes[current]) return;
      // Every section counts the same, because every link is the same height.
      const { top, bottom } = boxes[current];
      const end = boxes[current + 1]?.top ?? bottom;
      const within = Math.min(1, Math.max(0, (line - top) / (end - top)));
      progress.set((current + within) / boxes.length);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key, progress]);

  return { active, progress };
};

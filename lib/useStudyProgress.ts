import { motionValue } from "motion/react";
import { useEffect, useState } from "react";
import { CaseStudy, sectionId } from "@/lib/caseStudies";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Follows the scroll through every case study on the page. Gives the index of
 * the current study and of the section being read in it, and how far through
 * each study the visitor is, from 0 to 1.
 */
export const useStudyProgress = (studies: CaseStudy[]) => {
  const [current, setCurrent] = useState({ study: 0, section: 0 });
  const [progress] = useState(() => studies.map(() => motionValue(0)));

  useEffect(() => {
    const find = (id: string) => document.getElementById(id);

    const update = () => {
      const line = window.innerHeight * 0.4;
      // A study opens in the menu as its panel comes up the screen.
      const arrives = window.innerHeight * 0.6;
      let study = 0;
      const reading = studies.map(({ slug, sections }, index) => {
        const top = find(slug)?.getBoundingClientRect().top ?? 0;
        if (index > 0 && top <= arrives) study = index;

        const boxes = sections.flatMap(
          ({ id }) => find(sectionId(slug, id))?.getBoundingClientRect() ?? [],
        );
        const passed = boxes.filter((box) => box.top <= line).length;
        const section = Math.max(0, passed - 1);
        if (!boxes[section]) return 0;

        // Every section counts the same, as every link is the same height.
        const { top: start, bottom } = boxes[section];
        const end = boxes[section + 1]?.top ?? bottom;
        const within = clamp((line - start) / (end - start));
        progress[index].set((section + within) / boxes.length);
        return section;
      });

      setCurrent((before) =>
        before.study === study && before.section === reading[study]
          ? before
          : { study, section: reading[study] },
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [progress, studies]);

  return { current, progress };
};

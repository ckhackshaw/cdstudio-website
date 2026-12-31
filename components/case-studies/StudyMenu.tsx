"use client";

import { motion, MotionValue } from "motion/react";
import { CSSProperties, FC, useState } from "react";
import { CaseStudy, sectionId, studyColor } from "@/lib/caseStudies";
import { getProject } from "@/lib/projects";
import { useStudyProgress } from "@/lib/useStudyProgress";

interface MenuProps {
  /** Every study, in the order they appear on the page. */
  studies: CaseStudy[];
}

interface StudyListProps extends MenuProps {
  current: { study: number; section: number };
  progress: MotionValue<number>[];
  onChoose?: () => void;
}

const colorOf = ({ slug }: CaseStudy) =>
  ({ "--study": studyColor(getProject(slug)) }) as CSSProperties;

/**
 * Every case study by name. The sections of the current one are open, and fold
 * away as the next one arrives.
 */
const StudyList: FC<StudyListProps> = ({
  studies,
  current,
  progress,
  onChoose,
}) => (
  <ul className="grid gap-8">
    {studies.map((study, index) => {
      const { slug, sections } = study;
      const open = index === current.study;
      return (
        <li key={slug} style={colorOf(study)}>
          <a
            href={`#${slug}`}
            onClick={onChoose}
            className={`focus-ring type-card rounded-sm transition-opacity duration-1000 lg:text-[1.375rem] ${
              open ? "" : "opacity-60 hover:opacity-100"
            }`}
          >
            {getProject(slug).name}
          </a>
          <div
            inert={!open}
            className={`grid transition-[grid-template-rows,opacity] duration-1400 ease-[cubic-bezier(0.45,0,0.25,1)] motion-reduce:transition-none ${
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="relative mt-4 lg:pl-5">
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-0.5 bg-foreground/20 max-lg:hidden"
                />
                <motion.span
                  aria-hidden
                  style={{ scaleY: progress[index] }}
                  className="absolute inset-y-0 left-0 w-0.5 origin-top bg-(--study) max-lg:hidden"
                />
                <ul className="grid gap-1">
                  {sections.map(({ id, name }, position) => {
                    const active = open && position === current.section;
                    return (
                      <li key={id}>
                        <a
                          href={`#${sectionId(slug, id)}`}
                          onClick={onChoose}
                          aria-current={active ? "location" : undefined}
                          className={`type-label block rounded-sm py-2.5 transition focus-visible:outline-2 focus-visible:-outline-offset-2 lg:py-2 ${
                            active
                              ? "text-(--study)"
                              : "opacity-60 hover:opacity-100"
                          }`}
                        >
                          {name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </li>
      );
    })}
  </ul>
);

/** Stays beside the case studies on large screens. */
export const SideMenu: FC<MenuProps> = ({ studies }) => (
  <nav
    aria-label="Case study sections"
    className="sticky top-16 self-start max-lg:hidden"
  >
    <StudyList studies={studies} {...useStudyProgress(studies)} />
  </nav>
);

/** A slim bar on small screens, which opens into the same list. */
export const SectionBar: FC<MenuProps> = ({ studies }) => {
  const [open, setOpen] = useState(false);
  const { current, progress } = useStudyProgress(studies);
  const study = studies[current.study];

  return (
    <nav
      aria-label="Case study sections"
      style={colorOf(study)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className="sticky top-0 z-10 h-14 bg-surface lg:hidden"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="section-list"
        onClick={() => setOpen((value) => !value)}
        className="type-label flex h-14 w-full cursor-pointer items-center gap-3 px-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground md:px-8"
      >
        <span>{getProject(study.slug).name}</span>
        <span className="text-(--study) transition-colors duration-500">
          {study.sections[current.section].name}
        </span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className={`ml-auto size-5 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="M4 7L10 13L16 7" />
        </svg>
      </button>
      <span
        aria-hidden
        className="absolute inset-x-0 top-13.5 h-0.5 bg-foreground/20"
      />
      <motion.span
        key={study.slug}
        aria-hidden
        style={{ scaleX: progress[current.study] }}
        className="absolute inset-x-0 top-13.5 h-0.5 origin-left bg-(--study)"
      />
      <div
        id="section-list"
        inert={!open}
        className={`absolute inset-x-0 top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto bg-surface px-6 py-6 transition duration-300 md:px-8 ${
          open ? "" : "-translate-y-2 opacity-0"
        }`}
      >
        <StudyList
          studies={studies}
          current={current}
          progress={progress}
          onChoose={() => setOpen(false)}
        />
      </div>
    </nav>
  );
};

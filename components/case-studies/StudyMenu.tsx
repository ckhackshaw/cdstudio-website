"use client";

import { motion, MotionValue } from "motion/react";
import { FC, useState } from "react";
import { caseStudies, CaseStudy, sectionId } from "@/lib/caseStudies";
import { getProject } from "@/lib/projects";
import { useActiveSection } from "@/lib/useActiveSection";

interface MenuProps {
  /** The study this menu sits beside. Its sections are listed. */
  study: CaseStudy;
}

interface StudyListProps extends MenuProps {
  active: number;
  /** Fills the line beside the links as the page scrolls. */
  progress: MotionValue<number>;
  onChoose?: () => void;
}

/** Every case study by name, with the sections of the current one open. */
const StudyList: FC<StudyListProps> = ({ study, active, progress, onChoose }) => (
  <ul className="grid gap-10">
    {caseStudies.map(({ slug, sections }) => {
      const current = slug === study.slug;
      return (
        <li key={slug}>
          <a
            href={`#${slug}`}
            onClick={onChoose}
            className={`focus-ring type-card rounded-sm transition-opacity lg:text-[1.375rem] ${
              current ? "" : "opacity-60 hover:opacity-100"
            }`}
          >
            {getProject(slug).name}
          </a>
          {current && (
            <div className="relative mt-4 lg:pl-5">
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-0.5 bg-foreground/20 max-lg:hidden"
              />
              <motion.span
                aria-hidden
                style={{ scaleY: progress }}
                className="absolute inset-y-0 left-0 w-0.5 origin-top bg-(--study) max-lg:hidden"
              />
              <ul className="grid gap-1">
                {sections.map(({ id, name }, index) => (
                  <li key={id}>
                    <a
                      href={`#${sectionId(slug, id)}`}
                      onClick={onChoose}
                      aria-current={index === active ? "location" : undefined}
                      className={`focus-ring type-label block rounded-sm py-2.5 transition lg:py-2 ${
                        index === active
                          ? "text-(--study)"
                          : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </li>
      );
    })}
  </ul>
);

const useStudySections = (study: CaseStudy) =>
  useActiveSection(study.sections.map(({ id }) => sectionId(study.slug, id)));

/** Beside the content on large screens. */
export const SideMenu: FC<MenuProps> = ({ study }) => (
  <nav
    aria-label="Case study sections"
    className="sticky top-16 self-start max-lg:hidden"
  >
    <StudyList study={study} {...useStudySections(study)} />
  </nav>
);

/** A slim bar on small screens, which opens into the same list. */
export const SectionBar: FC<MenuProps> = ({ study }) => {
  const [open, setOpen] = useState(false);
  const { active, progress } = useStudySections(study);
  const listId = `${study.slug}-section-list`;

  return (
    <nav
      aria-label="Case study sections"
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
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="type-label flex h-14 w-full cursor-pointer items-center gap-3 px-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground md:px-8"
      >
        <span>{getProject(study.slug).name}</span>
        <span className="text-(--study)">{study.sections[active].name}</span>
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
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-13.5 h-0.5 origin-left bg-(--study)"
      />
      <div
        id={listId}
        inert={!open}
        className={`absolute inset-x-0 top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto bg-surface px-6 py-6 transition duration-300 md:px-8 ${
          open ? "" : "-translate-y-2 opacity-0"
        }`}
      >
        <StudyList
          study={study}
          active={active}
          progress={progress}
          onChoose={() => setOpen(false)}
        />
      </div>
    </nav>
  );
};

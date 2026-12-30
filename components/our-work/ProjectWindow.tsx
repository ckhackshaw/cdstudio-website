"use client";

import { motion, Variants } from "motion/react";
import { FC, useEffect, useLayoutEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import RoundButton from "@/components/ui/RoundButton";
import { START_A_PROJECT } from "@/lib/navigation";
import type { Project } from "@/lib/projects";
import Slideshow from "./Slideshow";

interface ProjectWindowProps {
  project: Project;
  /** False when the page was opened at this project's own address. */
  fromCard: boolean;
  onClose: () => void;
}

/** Where the project's card is, relative to the middle of the screen. */
const cardOrigin = (slug: string) => {
  const box = document
    .querySelector(`main [data-project="${slug}"]`)
    ?.getBoundingClientRect();
  if (!box) return { x: 0, y: 80, scale: 0.7 };
  return {
    x: box.left + box.width / 2 - window.innerWidth / 2,
    y: box.top + box.height / 2 - window.innerHeight / 2,
    scale: box.width / Math.min(1280, window.innerWidth),
  };
};

const ease = [0.2, 0.8, 0.2, 1] as const;

/** The window lifts off its card towards the visitor, and back on closing. */
const panel: Variants = {
  closed: ({ slug, measure }: { slug: string; measure: boolean }) => ({
    ...(measure ? cardOrigin(slug) : { x: 0, y: 80, scale: 0.7 }),
    rotateX: 14,
    opacity: 0,
    transition: { duration: 0.45, ease, opacity: { duration: 0.3, delay: 0.15 } },
  }),
  open: {
    x: 0,
    y: 0,
    scale: 1,
    rotateX: 0,
    opacity: 1,
    transition: { duration: 0.65, ease, opacity: { duration: 0.2 } },
  },
};

const ProjectWindow: FC<ProjectWindowProps> = ({
  project,
  fromCard,
  onClose,
}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // Closing before the element is removed returns focus to the card.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  // The sticky header takes over once the big title has scrolled away.
  useEffect(() => {
    if (!title.current) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setScrolled(
          !entry.isIntersecting &&
            entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0) + 88,
        ),
      { root: scroller.current, rootMargin: "-88px 0px 0px 0px" },
    );
    observer.observe(title.current);
    return () => observer.disconnect();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={project.name}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-foreground perspective-[1600px] backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-0 bg-background/85"
      />
      <motion.div
        variants={panel}
        custom={{ slug: project.slug, measure: fromCard }}
        initial="closed"
        animate="open"
        exit="closed"
        className="relative mx-auto h-full overflow-hidden bg-surface md:my-10 md:h-[calc(100dvh-5rem)] md:w-[min(80rem,calc(100vw-4rem))] md:rounded-3xl"
      >
        <div
          inert={!scrolled}
          className={`absolute inset-x-0 top-0 z-10 flex h-16 items-center justify-between gap-4 border-b border-foreground/12 bg-surface pr-17 pl-6 transition duration-300 md:h-22 md:pr-24 md:pl-12 ${
            scrolled ? "" : "-translate-y-full opacity-0"
          }`}
        >
          <p className="type-card truncate">{project.name}</p>
          <Button href={START_A_PROJECT} className="max-md:hidden">
            Start a project
          </Button>
        </div>
        <RoundButton
          icon="close"
          aria-label="Close project"
          onClick={onClose}
          className={`absolute right-3 z-20 transition-[top] duration-300 md:right-6 ${
            scrolled ? "top-2.5 md:top-4" : "top-3 md:top-6"
          }`}
        />

        <div
          ref={scroller}
          className="flex h-full flex-col overflow-y-auto overscroll-contain"
        >
          <Slideshow project={project} />
          <div className="flex flex-col items-start gap-6 px-6 pt-10 md:flex-row md:items-center md:justify-between md:px-12 md:pt-14">
            <h2 ref={title} className="type-statement">
              {project.name}
            </h2>
            <Button href={START_A_PROJECT}>Start a project</Button>
          </div>
          <div className="flex flex-col gap-8 px-6 pt-10 pb-14 md:flex-row md:justify-between md:px-12 md:pb-18">
            <p className="type-body max-w-150">{project.summary}</p>
            <div className="md:w-90 md:shrink-0">
              <h3 className="type-label">What we did</h3>
              <p className="type-accent mt-2">{project.work}</p>
              {project.website && (
                <a
                  href={project.website}
                  className="focus-ring type-label mt-8 inline-block rounded-sm text-accent underline decoration-1 underline-offset-4 md:mt-6"
                >
                  Visit the website
                </a>
              )}
            </div>
          </div>
          {/* PLACEHOLDER until a second large image is supplied. */}
          <div className="shrink-0 px-6 pb-32 md:px-12 md:pb-12">
            <div className="grid h-64 place-items-center rounded-xl bg-foreground/12 md:aspect-1184/666 md:h-auto">
              <p className="type-label">{project.name} image 2</p>
            </div>
          </div>
        </div>

        <div
          inert={!scrolled}
          className={`absolute inset-x-0 bottom-0 border-t border-foreground/12 bg-surface px-6 pt-3 pb-6 transition duration-300 md:hidden ${
            scrolled ? "" : "translate-y-full"
          }`}
        >
          <Button href={START_A_PROJECT} className="w-full">
            Start a project
          </Button>
        </div>
      </motion.div>
    </dialog>
  );
};

export default ProjectWindow;

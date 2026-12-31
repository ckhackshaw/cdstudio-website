"use client";

import { motion } from "motion/react";
import { FC, useLayoutEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import ProjectImage from "@/components/ui/ProjectImage";
import RoundButton from "@/components/ui/RoundButton";
import { START_A_PROJECT } from "@/lib/navigation";
import type { Project } from "@/lib/projects";
import ProjectStory from "./ProjectStory";
import Slideshow, { CARD_SIZES } from "./Slideshow";
import { FLIGHT, useCardFlight } from "./useCardFlight";
import { useDockingTitle } from "./useDockingTitle";

interface ProjectWindowProps {
  project: Project;
  /** False when the page was opened at this project's own address. */
  fromCard: boolean;
  onClose: () => void;
}

const ProjectWindow: FC<ProjectWindowProps> = ({
  project,
  fromCard,
  onClose,
}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  // Closing before the element is removed returns focus to the card.
  useLayoutEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  // After showModal, because the window has no size until then.
  const panel = useCardFlight(project.slug, fromCard);

  const titleRow = useDockingTitle(dialog, scroller);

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
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-foreground [--dock-shrink:0] [--dock-y:0px] [--dock:0] backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: FLIGHT.close }}
        className="pointer-events-none absolute inset-0 bg-background/85"
      />
      <div
        ref={panel}
        className="relative mx-auto h-full overflow-hidden md:my-10 md:h-[calc(100dvh-5rem)] md:w-[min(80rem,calc(100vw-4rem))] md:rounded-3xl"
      >
        <div data-flight="surface" className="absolute inset-0 bg-surface" />
        <div data-flight="content" className="relative h-full">
          {/* The card's photo, shown only while it travels. */}
          <div
            data-flight="photo"
            aria-hidden
            className="absolute top-0 left-0 z-30 hidden overflow-hidden"
          >
            <ProjectImage project={project} sizes={CARD_SIZES} priority />
          </div>
          <RoundButton
            icon="close"
            aria-label="Close project"
            data-arrive="still"
            onClick={onClose}
            className="absolute top-3 right-3 z-20 translate-y-[calc(var(--dock)*-2px)] md:top-6 md:right-6 md:translate-y-[calc(var(--dock)*-8px)]"
          />

          <div
            ref={scroller}
            className="flex h-full scroll-pt-22 flex-col overflow-y-auto overscroll-contain"
          >
            <Slideshow project={project} />
            {/* Shrinks into the bar at the top, so it never leaves the screen. */}
            <div
              ref={titleRow}
              data-flight="bar"
              className="sticky z-10 flex shrink-0 items-center justify-between gap-6 px-6 pt-10 md:px-12 md:pt-14"
            >
              <div
                data-flight="bar-surface"
                aria-hidden
                className="absolute inset-0 bg-surface"
              >
                <span className="absolute inset-x-0 bottom-0 h-px bg-foreground/12 opacity-[calc((var(--dock)-0.8)*5)]" />
              </div>
              <div className="origin-left translate-y-[calc(var(--dock)*var(--dock-y))] scale-[calc(1-var(--dock)*var(--dock-shrink))]">
                <h2 data-flight="title" className="type-statement">
                  {project.name}
                </h2>
              </div>
              {/* Moves left as it docks, to clear the close button. */}
              <div className="origin-right translate-x-[calc(var(--dock)*-3rem)] translate-y-[calc(var(--dock)*var(--dock-y))] scale-[calc(1-var(--dock)*0.1)] max-md:hidden">
                <div data-arrive="right">
                  <Button href={START_A_PROJECT}>Start a project</Button>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-8 px-6 pt-10 pb-14 md:flex-row md:justify-between md:px-12 md:pb-18">
              <p data-arrive="left" className="type-body max-w-150">{project.summary}</p>
              <div data-arrive="right" className="md:w-90 md:shrink-0">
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
            <div
              data-arrive="still"
              className="shrink-0 px-6 pb-36 md:px-12 md:pb-24"
            >
              <ProjectStory project={project} />
            </div>
          </div>

          {/* Phones have no room for the button in the bar, so it stays here. */}
          <div
            data-arrive="still"
            className="absolute inset-x-0 bottom-0 z-10 border-t border-foreground/12 bg-surface px-6 pt-3 pb-6 md:hidden"
          >
            <Button href={START_A_PROJECT} className="w-full">
              Start a project
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default ProjectWindow;

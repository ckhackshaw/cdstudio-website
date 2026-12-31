"use client";

import { FC, useRef } from "react";
import ProjectImage from "@/components/ui/ProjectImage";
import RoundButton from "@/components/ui/RoundButton";
import type { Project } from "@/lib/projects";

/** Matches the cards in ProjectGrid, so their photos are already loaded. */
export const CARD_SIZES =
  "(width >= 71.5rem) 328px, (width >= 40rem) 45vw, 100vw";

/** Swipes by itself on touch screens, because the slides are a scroll strip. */
const Slideshow: FC<{ project: Project }> = ({ project }) => {
  const strip = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const box = strip.current;
    if (!box) return;
    const count = box.children.length;
    const current = Math.round(box.scrollLeft / box.clientWidth);
    const next = (current + direction + count) % count;
    box.scrollTo({ left: next * box.clientWidth, behavior: "smooth" });
  };

  return (
    <div
      data-flight="slides"
      role="group"
      aria-roledescription="slideshow"
      aria-label={`${project.name} images`}
      className="relative h-[min(25rem,50dvh)] shrink-0 md:h-[min(37.5rem,66dvh)]"
    >
      <ul
        ref={strip}
        tabIndex={0}
        className="flex h-full snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain motion-reduce:scroll-auto"
      >
        <li className="relative w-full shrink-0 snap-center overflow-hidden">
          {/* The card's photo stands in until the large one has loaded. */}
          {project.image && (
            <div aria-hidden className="absolute inset-0">
              <ProjectImage project={project} sizes={CARD_SIZES} />
            </div>
          )}
          <ProjectImage
            project={project}
            sizes="(width >= 84rem) 1280px, 100vw"
          />
        </li>
        {/* PLACEHOLDERS until more photos are supplied. */}
        {[2, 3].map((number) => (
          <li
            key={number}
            className="grid w-full shrink-0 snap-center place-items-center bg-foreground/12"
          >
            <p className="type-label">
              {project.name} slide {number}
            </p>
          </li>
        ))}
      </ul>
      <RoundButton
        icon="previous"
        aria-label="Previous image"
        data-arrive="still"
        onClick={() => move(-1)}
        className="absolute top-1/2 left-3 -translate-y-1/2 md:left-6"
      />
      <RoundButton
        icon="next"
        aria-label="Next image"
        data-arrive="still"
        onClick={() => move(1)}
        className="absolute top-1/2 right-3 -translate-y-1/2 md:right-6"
      />
    </div>
  );
};

export default Slideshow;

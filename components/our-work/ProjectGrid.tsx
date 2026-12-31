"use client";

import { AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";
import { MouseEvent, useState } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import { featured, Project, projectHref, projects } from "@/lib/projects";
import ProjectWindow from "./ProjectWindow";

const PAGE = "/our-work";
const others = projects.filter(
  ({ slug }) => !featured.some((item) => item.slug === slug),
);

/**
 * The address decides which project window is open, so every window can be
 * linked to and the browser's back button closes it.
 */
const ProjectGrid = () => {
  const pathname = usePathname();
  const [fromCard, setFromCard] = useState(false);
  const open = projects.find(({ slug }) => pathname === `${PAGE}/${slug}`);

  const openProject = (
    event: MouseEvent<HTMLAnchorElement>,
    project: Project,
  ) => {
    // Leave "open in a new tab" clicks to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setFromCard(true);
    window.history.pushState(null, "", projectHref(project));
  };

  const close = () => {
    if (fromCard) window.history.back();
    else window.history.replaceState(null, "", PAGE);
  };

  return (
    <>
      <ul className="mt-12 grid gap-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
        {others.map((project, index) => (
          <li key={project.slug}>
            <Reveal delay={(index % 3) * 0.1}>
              <ProjectCard
                project={project}
                compact
                revealTitle
                titleDelay={(index % 3) * 0.1}
                sizes="(width >= 71.5rem) 328px, (width >= 40rem) 45vw, 100vw"
                onClick={(event) => openProject(event, project)}
              />
            </Reveal>
          </li>
        ))}
      </ul>
      <AnimatePresence onExitComplete={() => setFromCard(false)}>
        {open && (
          <ProjectWindow
            key={open.slug}
            project={open}
            fromCard={fromCard}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectGrid;

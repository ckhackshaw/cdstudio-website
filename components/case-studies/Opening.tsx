"use client";

import { inView } from "motion/react";
import { FC, useEffect, useRef, useState } from "react";
import ProjectImage from "@/components/ui/ProjectImage";
import Reveal from "@/components/ui/Reveal";
import RisingWords from "@/components/ui/RisingWords";
import Uncover from "@/components/ui/Uncover";
import { featured, Project } from "@/lib/projects";
import { slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

interface OpeningProps {
  project: Project;
  /** Opens the page, so it takes the full width and is there from the start. */
  first?: boolean;
}

/**
 * The full-colour panel that opens a case study. The panel rises first, then
 * the name, the type of work and the photo arrive in turn.
 */
const Opening: FC<OpeningProps> = ({ project, first = false }) => {
  const { paper, ink } = project.colors ?? {
    paper: "var(--band)",
    ink: "var(--foreground)",
  };
  const Title = first ? "h1" : "h2";
  // Cropped the same way as the project's panel on Our Work.
  const focus = featured.find(({ slug }) => slug === project.slug)?.focus;

  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const calm = useCalmMotion();

  useEffect(() => {
    if (calm || !panel.current) return;
    let timer: ReturnType<typeof setTimeout>;
    const stop = inView(
      panel.current,
      (element) => {
        slideIn(element, {
          from: "0 90px",
          duration: 1.2,
          delay: 0.15,
          ease: [0.2, 0.7, 0.2, 1],
        });
        timer = setTimeout(() => setOpen(true), 550);
      },
      // Further down the page, it waits until enough of it can be seen.
      { amount: first ? "some" : 0.25 },
    );
    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [calm, first]);

  return (
    <div className={first ? "px-6 pt-19 pb-8 md:px-8 lg:pt-27" : ""}>
      <div
        ref={panel}
        style={{ backgroundColor: paper, color: ink }}
        className="mx-auto flex max-w-344 flex-col overflow-hidden rounded-3xl opacity-0 motion-reduce:opacity-100 md:h-[min(47.3rem,calc(100svh-9rem))] md:min-h-130 md:rounded-[2rem]"
      >
        <div className="p-6 md:px-12 md:pt-12 md:pb-10">
          <Title className="type-project">
            <RisingWords ready={open}>
              {project.shortName ?? project.name}
            </RisingWords>
          </Title>
          <Reveal from="left" ready={open} delay={0.4}>
            <p className="type-accent mt-3 md:mt-4">{project.work}</p>
          </Reveal>
        </div>
        <Uncover
          ready={open}
          amount="some"
          delay={0.6}
          className="h-80 md:h-auto md:min-h-0 md:flex-1"
        >
          <ProjectImage
            project={project}
            priority={first}
            sizes={
              first
                ? "(width >= 90rem) 1376px, 100vw"
                : "(width >= 90rem) 1048px, 100vw"
            }
            className={focus}
          />
        </Uncover>
      </div>
    </div>
  );
};

export default Opening;

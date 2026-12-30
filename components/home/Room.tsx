"use client";

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { FC, useRef } from "react";
import ProjectButton from "@/components/ui/ProjectButton";
import ProjectImage from "@/components/ui/ProjectImage";
import { getProject } from "@/lib/projects";

/** Soft pool of light so the room feels lit rather than flat. */
const ROOM_LIGHT =
  "radial-gradient(ellipse at 72% 40%, rgba(255,255,255,0.28) 0%, transparent 45%, rgba(0,0,0,0.28) 100%)";

interface RoomProps {
  slug: string;
  line: string;
}

/**
 * A full-screen project in its own colours. Light opens the room as it
 * scrolls in, then the screen holds still while the images move past.
 */
const Room: FC<RoomProps> = ({ slug, line }) => {
  const project = getProject(slug);
  const { paper, ink } = project.colors ?? {
    paper: "var(--band)",
    ink: "var(--foreground)",
  };

  const room = useRef<HTMLElement>(null);
  const { scrollYProgress: arriving } = useScroll({
    target: room,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: held } = useScroll({
    target: room,
    offset: ["start start", "end end"],
  });

  const radius = useTransform(arriving, [0.1, 0.95], [0, 130]);
  const clipPath = useMotionTemplate`circle(${radius}vmax at 50% 20%)`;
  const nameY = useTransform(arriving, [0.55, 1], ["110%", "0%"]);
  const detail = useTransform(arriving, [0.8, 1], [0, 1]);
  const slide = useTransform(held, [0.12, 0.9], [0, 1]);

  return (
    <section ref={room} className="relative h-[320svh] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh min-h-140 overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <motion.div
          style={{
            clipPath,
            color: ink,
            backgroundColor: paper,
            backgroundImage: ROOM_LIGHT,
          }}
          className="h-full motion-reduce:[clip-path:none]!"
        >
          <div className="mx-auto flex h-full max-w-400 flex-col gap-9 px-6 pt-16 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8 md:pt-0">
            <div className="flex flex-col items-start gap-6 md:gap-11">
              <h2 className="type-project">
                {project.name.split(" ").map((word) => (
                  <span
                    key={word}
                    className="-mb-[0.2em] block overflow-hidden pb-[0.2em]"
                  >
                    <motion.span
                      style={{ y: nameY }}
                      className="block motion-reduce:transform-none!"
                    >
                      {word}{" "}
                    </motion.span>
                  </span>
                ))}
              </h2>
              <motion.div
                style={{ opacity: detail }}
                className="flex flex-col items-start gap-6 motion-reduce:opacity-100! md:gap-11"
              >
                <div>
                  <p className="type-accent mb-1">{project.work}</p>
                  <p className="type-body">{line}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 md:gap-4">
                  {project.caseStudy ? (
                    <ProjectButton
                      href={project.caseStudy}
                      ink={ink}
                      paper={paper}
                    >
                      Case study
                    </ProjectButton>
                  ) : (
                    <p className="type-label">Case study coming soon</p>
                  )}
                  <ProjectButton
                    href="/our-work"
                    ink={ink}
                    paper={paper}
                    outline
                  >
                    Our Work
                  </ProjectButton>
                </div>
              </motion.div>
            </div>

            {/* --slide is one image, --travel is how far the column moves. */}
            <div className="[--gap:1rem] [--slide:74vw] min-h-0 flex-1 overflow-hidden [container-type:size] motion-reduce:flex-none motion-reduce:pb-10 motion-reduce:[container-type:normal] md:h-full md:max-w-170 md:[--gap:1.5rem] md:[--slide:min(39.9vw,35.9rem,70svh)] md:motion-reduce:h-auto md:motion-reduce:flex-1">
              <motion.div
                style={{ "--slid": slide } as object}
                className="flex translate-y-[calc(var(--slid)*var(--travel))] flex-col gap-(--gap) [--travel:calc(100cqh-1.5rem-3*var(--slide)-2*var(--gap))] motion-reduce:translate-y-0! md:pt-[calc((100svh-var(--slide))/2)] md:[--travel:calc(-2*(var(--slide)+var(--gap)))] md:motion-reduce:pt-10"
              >
                <div className="relative h-(--slide) shrink-0 overflow-hidden rounded-xl md:rounded-2xl">
                  <ProjectImage
                    project={project}
                    sizes="(width >= 48rem) 47vw, 100vw"
                  />
                </div>
                {/* PLACEHOLDERS until more photos are supplied. */}
                {[2, 3].map((number) => (
                  <div
                    key={number}
                    style={{ backgroundColor: `${ink}29` }}
                    className="grid h-(--slide) shrink-0 place-items-center rounded-xl md:rounded-2xl"
                  >
                    <p className="type-label">
                      {project.name} image {number}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Room;

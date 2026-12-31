"use client";

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { CSSProperties, FC, useRef } from "react";
import ProjectButton from "@/components/ui/ProjectButton";
import ProjectImage from "@/components/ui/ProjectImage";
import { getProject } from "@/lib/projects";

/** Soft pool of light so the room feels lit rather than flat. */
const ROOM_LIGHT =
  "radial-gradient(ellipse at 72% 40%, rgba(255,255,255,0.28) 0%, transparent 45%, rgba(0,0,0,0.28) 100%)";

interface RoomProps {
  slug: string;
  line: string;
  /** Where its light bursts from, in percent of the screen. */
  origin: { x: number; y: number };
  /** Set when another room comes next, so this one holds while it opens. */
  followed?: boolean;
}

/**
 * How long the screen holds still, in svh, and how much longer when the next
 * room opens over this one. The section is one screen taller than its hold.
 */
const HOLD = 304;
const NEXT_OPENS = 70;

/**
 * A full-screen project in its own colours. It lies over the end of the
 * section before it, which must hold still for 70svh while this one's light
 * bursts open. The name rises, the image uncovers itself, and then the other
 * images move past.
 */
const Room: FC<RoomProps> = ({ slug, line, origin, followed = false }) => {
  const project = getProject(slug);
  const { paper, ink } = project.colors ?? {
    paper: "var(--band)",
    ink: "var(--foreground)",
  };

  const room = useRef<HTMLElement>(null);
  const { scrollYProgress: held } = useScroll({
    target: room,
    offset: ["start start", "end end"],
  });

  // How far into the hold each part starts and ends.
  const hold = HOLD + (followed ? NEXT_OPENS : 0);
  const during = (from: number, to: number) => [from / hold, to / hold];

  const radius = useTransform(held, during(0, 69), [0, 150]);
  const clipPath = useMotionTemplate`circle(${radius}vmax at ${origin.x}% ${origin.y}%)`;
  const nameY = useTransform(held, during(28, 69), ["135%", "0%"]);
  const detail = useTransform(held, during(60, 83), [0, 1]);
  const covered = useTransform(held, during(37, 87), [100, 0]);
  const imageClip = useMotionTemplate`inset(${covered}% 0% 0% 0% round 1rem)`;
  const imageScale = useTransform(held, during(37, 138), [1.3, 1]);
  const imageY = useTransform(held, during(37, 110), [70, 0]);
  const others = useTransform(held, during(85, 110), [0, 1]);
  const slide = useTransform(held, during(110, 282), [0, 1]);

  return (
    <section
      ref={room}
      style={{ "--hold": `${hold}svh` } as CSSProperties}
      className="pointer-events-none relative -mt-[170svh] h-[calc(100svh+var(--hold))] motion-reduce:mt-0 motion-reduce:h-auto"
    >
      <div className="sticky top-0 h-svh min-h-140 overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <motion.div
          style={{
            clipPath,
            color: ink,
            backgroundColor: paper,
            backgroundImage: ROOM_LIGHT,
          }}
          className="pointer-events-auto h-full motion-reduce:[clip-path:none]!"
        >
          <div className="mx-auto flex h-full max-w-400 flex-col gap-9 px-6 pt-16 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8 md:pt-0">
            <div className="flex flex-col items-start gap-6 md:gap-11">
              <h2 className="type-project">
                {(project.shortName ?? project.name).split(" ").map((word) => (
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
                <motion.div
                  style={{ clipPath: imageClip, y: imageY }}
                  className="relative h-(--slide) shrink-0 overflow-hidden rounded-xl motion-reduce:transform-none! motion-reduce:[clip-path:none]! md:rounded-2xl"
                >
                  <motion.div
                    style={{ scale: imageScale }}
                    className="absolute inset-0 motion-reduce:transform-none!"
                  >
                    <ProjectImage
                      project={project}
                      sizes="(width >= 48rem) 47vw, 100vw"
                    />
                  </motion.div>
                </motion.div>
                {/* PLACEHOLDERS until more photos are supplied. */}
                {[2, 3].map((number) => (
                  <motion.div
                    key={number}
                    style={{ backgroundColor: `${ink}29`, opacity: others }}
                    className="grid h-(--slide) shrink-0 place-items-center rounded-xl motion-reduce:opacity-100! md:rounded-2xl"
                  >
                    <p className="type-label">
                      {project.name} image {number}
                    </p>
                  </motion.div>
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

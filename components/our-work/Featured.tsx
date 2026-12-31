"use client";

import {
  inView,
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { FC, useEffect, useRef, useState } from "react";
import LineByLine, { LineGroup, Lines } from "@/components/ui/LineByLine";
import ProjectButton from "@/components/ui/ProjectButton";
import ProjectImage from "@/components/ui/ProjectImage";
import Reveal from "@/components/ui/Reveal";
import { featured, getProject } from "@/lib/projects";
import { play, slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

const EASE = [0.2, 0.7, 0.2, 1] as const;

interface PanelProps {
  slug: string;
  line: string;
  focus: string;
  index: number;
  /** How far the list has scrolled past the top of the screen, 0 to 1. */
  progress: MotionValue<number>;
  /** The panels stay hidden until this is true. */
  ready: boolean;
}

/**
 * Sticks to the top of the screen while the next panel slides over it. Panels
 * on screen when the page opens rise into place. Then, as each is seen, its
 * name rises, its details arrive line by line and its photo uncovers.
 */
const Panel: FC<PanelProps> = ({ slug, line, focus, index, progress, ready }) => {
  const project = getProject(slug);
  const { paper, ink } = project.colors ?? {
    paper: "var(--band)",
    ink: "var(--foreground)",
  };
  // Sinks back while the next panel covers it.
  const isLast = index === featured.length - 1;
  const scale = useTransform(
    progress,
    [index / featured.length, (index + 1) / featured.length],
    [1, isLast ? 1 : 0.86],
  );

  const card = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const calm = useCalmMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (calm || !ready || !card.current) return;
    const onScreen =
      card.current.getBoundingClientRect().top < window.innerHeight;
    const delay = 0.25 + index * 0.25;
    if (onScreen) {
      slideIn(card.current, {
        from: "0 90px",
        duration: 1.2,
        delay,
        ease: EASE,
      });
    } else {
      card.current.style.opacity = "1";
    }
    const timer = setTimeout(
      () => setOpen(true),
      onScreen ? (delay + 0.4) * 1000 : 0,
    );
    return () => clearTimeout(timer);
  }, [calm, index, ready]);

  useEffect(() => {
    if (calm || !open || !name.current || !photo.current) return;
    const stopName = inView(
      name.current,
      (heading) => {
        heading.querySelectorAll<HTMLElement>("[data-rise]").forEach((word) =>
          play(word, {
            from: { translate: "0 135%" },
            to: { translate: "0 0" },
            duration: 1.1,
            delay: 0,
            ease: EASE,
          }),
        );
      },
      { margin: "0px 0px -8% 0px" },
    );
    const stopPhoto = inView(photo.current, (box) => {
      const [cover, image] = box.querySelectorAll<HTMLElement>("[data-cover]");
      const timing = { duration: 1.4, delay: 0.8, ease: EASE };
      play(cover, {
        from: { clipPath: "inset(100% 0 0 0)", opacity: "0" },
        to: { clipPath: "inset(0 0 0 0)", opacity: "1" },
        ...timing,
      });
      play(image, { from: { scale: "1.3" }, to: { scale: "1" }, ...timing });
    });
    return () => {
      stopName();
      stopPhoto();
    };
  }, [calm, open]);

  return (
    // Overlaps the panel before it by the size of its rounded corners, so that
    // panel shows behind them.
    <li className={index > 0 ? "-mt-6 md:-mt-8" : ""}>
      <div ref={card} className="opacity-0 motion-reduce:opacity-100">
        <motion.article
          style={{ scale, backgroundColor: paper, color: ink }}
          className="motion-reduce:transform-none! flex origin-top flex-col overflow-hidden rounded-t-3xl md:h-[min(53.75rem,calc(100svh-2.5rem))] md:min-h-150 md:rounded-t-[2rem]"
        >
          <div className="flex flex-col items-start gap-5 p-6 md:gap-4 md:p-12">
            <div className="flex w-full flex-col-reverse items-start gap-5 md:flex-row md:justify-between">
              <h2 ref={name} className="type-project">
                {(project.shortName ?? project.name).split(" ").map((word) => (
                  <span key={word}>
                    {/* Hides the word until it rises past the bottom edge. */}
                    <span className="inline-block [clip-path:inset(-0.2em)]">
                      <span
                        data-rise
                        className="inline-block translate-y-[135%] motion-reduce:translate-y-0"
                      >
                        {word}
                      </span>
                    </span>{" "}
                  </span>
                ))}
              </h2>
              <Reveal from="right" ready={open} delay={0.4}>
                <p className="type-label relative rounded-full px-4 py-2">
                  <span
                    aria-hidden
                    style={{ backgroundColor: ink }}
                    className="absolute inset-0 rounded-full opacity-15"
                  />
                  Featured
                </p>
              </Reveal>
            </div>
            <LineByLine ready={open} delay={0.4} className="w-full">
              <LineGroup className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="type-accent">
                    <Lines>{project.work}</Lines>
                  </p>
                  <p className="type-body mt-2 max-w-105">
                    <Lines>{line}</Lines>
                  </p>
                </div>
                <Reveal from="right" ready={open} delay={0.7}>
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
                </Reveal>
              </LineGroup>
            </LineByLine>
          </div>
          <div
            ref={photo}
            className="relative h-80 overflow-hidden md:h-auto md:min-h-0 md:flex-1"
          >
            <div
              data-cover
              className="absolute inset-0 opacity-0 [clip-path:inset(100%_0_0_0)] motion-reduce:opacity-100 motion-reduce:[clip-path:none]"
            >
              <div data-cover className="absolute inset-0">
                <ProjectImage
                  project={project}
                  sizes="(width >= 90rem) 1376px, 100vw"
                  className={focus}
                />
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </li>
  );
};

const Featured: FC<{ ready: boolean }> = ({ ready }) => {
  // Measured on the list because the panels themselves stick to the screen.
  const list = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start start", "end start"],
  });

  return (
    <section aria-label="Featured projects" className="px-6 md:px-8">
      <ul ref={list} className="mx-auto max-w-344 *:sticky *:top-3 md:*:top-5">
        {featured.map((item, index) => (
          <Panel
            key={item.slug}
            {...item}
            index={index}
            progress={scrollYProgress}
            ready={ready}
          />
        ))}
      </ul>
    </section>
  );
};

export default Featured;

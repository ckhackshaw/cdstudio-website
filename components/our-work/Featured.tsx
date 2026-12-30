"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { FC, useRef } from "react";
import ProjectButton from "@/components/ui/ProjectButton";
import ProjectImage from "@/components/ui/ProjectImage";
import { featured, getProject } from "@/lib/projects";

interface PanelProps {
  slug: string;
  line: string;
  focus: string;
  last: boolean;
}

/** Sticks to the top of the screen while the next panel slides over it. */
const Panel: FC<PanelProps> = ({ slug, line, focus, last }) => {
  const project = getProject(slug);
  const { paper, ink } = project.colors ?? {
    paper: "var(--band)",
    ink: "var(--foreground)",
  };
  const panel = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: panel,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, last ? 1 : 0.92]);

  return (
    <li ref={panel}>
      <motion.article
        style={{ scale, backgroundColor: paper, color: ink }}
        className="flex origin-top flex-col overflow-hidden rounded-3xl md:h-[min(53.75rem,calc(100svh-2.5rem))] md:min-h-150 md:rounded-[2rem]"
      >
        <div className="flex flex-col items-start gap-5 p-6 md:gap-4 md:p-12">
          <div className="flex w-full flex-col-reverse items-start gap-5 md:flex-row md:justify-between">
            <h2 className="type-project">{project.shortName ?? project.name}</h2>
            <p className="type-label relative rounded-full px-4 py-2">
              <span
                aria-hidden
                style={{ backgroundColor: ink }}
                className="absolute inset-0 rounded-full opacity-15"
              />
              Featured
            </p>
          </div>
          <div className="flex w-full flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="type-accent">{project.work}</p>
              <p className="type-body mt-2 max-w-105">{line}</p>
            </div>
            {project.caseStudy ? (
              <ProjectButton href={project.caseStudy} ink={ink} paper={paper}>
                Case study
              </ProjectButton>
            ) : (
              <p className="type-label">Case study coming soon</p>
            )}
          </div>
        </div>
        <div className="relative h-80 overflow-hidden md:h-auto md:min-h-0 md:flex-1">
          <ProjectImage
            project={project}
            sizes="(width >= 90rem) 1376px, 100vw"
            className={focus}
          />
        </div>
      </motion.article>
    </li>
  );
};

const Featured = () => (
  <section aria-label="Featured projects" className="px-6 md:px-8">
    <ul className="mx-auto max-w-344 *:sticky *:top-3 md:*:top-5">
      {featured.map((item, index) => (
        <Panel key={item.slug} {...item} last={index === featured.length - 1} />
      ))}
    </ul>
  </section>
);

export default Featured;

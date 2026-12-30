import { FC } from "react";
import ProjectImage from "@/components/ui/ProjectImage";
import type { Project } from "@/lib/projects";

/** The full-colour panel that opens a case study. */
const Opening: FC<{ project: Project; first: boolean }> = ({
  project,
  first,
}) => {
  const { paper, ink } = project.colors ?? {
    paper: "var(--band)",
    ink: "var(--foreground)",
  };
  const Title = first ? "h1" : "h2";

  return (
    <div className={`px-6 pb-8 md:px-8 ${first ? "pt-19 lg:pt-27" : ""}`}>
      <div
        style={{ backgroundColor: paper, color: ink }}
        className="mx-auto flex max-w-344 flex-col overflow-hidden rounded-3xl md:h-[min(47.3rem,calc(100svh-9rem))] md:min-h-130 md:rounded-[2rem]"
      >
        <div className="p-6 md:px-12 md:pt-12 md:pb-10">
          <Title className="type-project">{project.name}</Title>
          <p className="type-accent mt-3 md:mt-4">{project.work}</p>
        </div>
        <div className="relative h-80 overflow-hidden md:h-auto md:min-h-0 md:flex-1">
          <ProjectImage
            project={project}
            priority={first}
            sizes="(width >= 90rem) 1376px, 100vw"
            className="object-top"
          />
        </div>
      </div>
    </div>
  );
};

export default Opening;

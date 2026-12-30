import Link from "next/link";
import { FC, MouseEvent, ReactNode } from "react";
import { Project, projectHref } from "@/lib/projects";
import ProjectImage from "./ProjectImage";

interface ProjectCardProps {
  project: Project;
  sizes: string;
  /** Smaller title, for grids with three cards across. */
  compact?: boolean;
  /** A wide image from tablet size up. */
  large?: boolean;
  /** Shown in place of the project's photo. */
  media?: ReactNode;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

const ProjectCard: FC<ProjectCardProps> = ({
  project,
  sizes,
  compact = false,
  large = false,
  media,
  onClick,
}) => (
  <Link
    href={projectHref(project)}
    onClick={onClick}
    className="group focus-ring block rounded-xl md:rounded-2xl"
  >
    <div
      data-project={project.slug}
      className={`relative overflow-hidden rounded-xl ${
        media ? "aspect-342/420" : "aspect-516/435"
      } ${
        large ? "md:aspect-1080/620" : "md:rounded-2xl"
      }`}
    >
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none">
        {media ?? <ProjectImage project={project} sizes={sizes} />}
      </div>
    </div>
    <h3 className={`type-card mt-5 ${compact ? "md:text-[1.375rem]" : ""}`}>
      {project.name}
    </h3>
    <p className="type-accent-small mt-0.5">{project.work}</p>
  </Link>
);

export default ProjectCard;

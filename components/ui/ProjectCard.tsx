import Link from "next/link";
import { FC, MouseEvent, ReactNode } from "react";
import { Project, projectHref } from "@/lib/projects";
import ProjectImage from "./ProjectImage";
import Reveal from "./Reveal";
import Uncover from "./Uncover";

interface ProjectCardProps {
  project: Project;
  sizes: string;
  /** Smaller title, for grids with three cards across. */
  compact?: boolean;
  /** A wide image from tablet size up. */
  large?: boolean;
  /** Shown in place of the project's photo. */
  media?: ReactNode;
  /** Fades the title in from the left as it is scrolled to. */
  revealTitle?: boolean;
  /** Uncovers the image from its bottom edge up as it is scrolled to. */
  uncover?: boolean;
  /** Seconds the card waits, so a row of cards arrives in order. */
  titleDelay?: number;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

const ProjectCard: FC<ProjectCardProps> = ({
  project,
  sizes,
  compact = false,
  large = false,
  media,
  revealTitle = false,
  uncover = false,
  titleDelay = 0,
  onClick,
}) => {
  const title = (
    <h3 className={`type-card ${compact ? "md:text-[1.375rem]" : ""}`}>
      {project.name}
    </h3>
  );
  const image = media ?? <ProjectImage project={project} sizes={sizes} />;
  const work = <p className="type-accent-small mt-0.5">{project.work}</p>;

  return (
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
          large ? "md:aspect-1376/700" : "md:rounded-2xl"
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none">
          {uncover ? (
            <Uncover delay={titleDelay} className="size-full">
              {image}
            </Uncover>
          ) : (
            image
          )}
        </div>
      </div>
      <div className="mt-5">
        {revealTitle ? (
          <>
            <Reveal from="left" delay={titleDelay}>
              {title}
            </Reveal>
            <Reveal from="left" delay={titleDelay + 0.15}>
              {work}
            </Reveal>
          </>
        ) : (
          <>
            {title}
            {work}
          </>
        )}
      </div>
    </Link>
  );
};

export default ProjectCard;

import Image from "next/image";
import { FC } from "react";
import type { Project } from "@/lib/projects";

interface ProjectImageProps {
  project: Project;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * Fills its positioned parent. Shows a labelled blank when a project has no
 * photo yet.
 */
const ProjectImage: FC<ProjectImageProps> = ({
  project,
  sizes,
  className = "",
  priority = false,
}) =>
  project.image ? (
    <Image
      src={project.image}
      alt={project.alt ?? ""}
      fill
      priority={priority}
      sizes={sizes}
      // Hides the rounded corners baked into the current files.
      className={`scale-[1.07] object-cover ${className}`}
    />
  ) : (
    <div className="absolute inset-0 grid place-items-center bg-foreground/12">
      <span className="type-label px-4 text-center opacity-60">
        {project.name} image
      </span>
    </div>
  );

export default ProjectImage;

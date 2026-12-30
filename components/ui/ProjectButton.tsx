import Link from "next/link";
import { FC, ReactNode } from "react";

interface ProjectButtonProps {
  href: string;
  children: ReactNode;
  /** The project's own colours: text and background swap places. */
  ink: string;
  paper: string;
  outline?: boolean;
}

/** A pill in a project's own colours, for rooms and featured panels. */
const ProjectButton: FC<ProjectButtonProps> = ({
  href,
  children,
  ink,
  paper,
  outline = false,
}) => (
  <Link
    href={href}
    style={{
      color: outline ? ink : paper,
      backgroundColor: outline ? "transparent" : ink,
      borderColor: ink,
      outlineColor: ink,
    }}
    className="type-label inline-flex items-center justify-center rounded-full border-[1.5px] px-5.5 py-2.5 whitespace-nowrap transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4"
  >
    {children}
  </Link>
);

export default ProjectButton;

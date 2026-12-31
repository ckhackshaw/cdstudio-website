import { FC } from "react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Reveal from "@/components/ui/Reveal";
import type { Project } from "@/lib/projects";

interface StoryPartProps {
  title: string;
  text: string;
}

/** A heading on the left with its text on the right, stacked on phones. */
const StoryPart: FC<StoryPartProps> = ({ title, text }) => (
  <div className="flex flex-col gap-3 md:flex-row md:justify-between md:gap-12">
    <Reveal from="left">
      <h3 className="type-card">{title}</h3>
    </Reveal>
    <Reveal from="left" delay={0.1} className="md:w-150 md:shrink-0">
      <p className="type-body">{text}</p>
    </Reveal>
  </div>
);

/**
 * The part of a project's window that is scrolled to.
 * PLACEHOLDERS: every image and all of the text, until each project has its
 * own.
 */
const ProjectStory: FC<{ project: Project }> = ({ project: { name } }) => (
  <div className="flex flex-col gap-14 md:gap-24">
    <Reveal>
      <ImagePlaceholder
        label={`${name} image 2`}
        className="h-64 md:aspect-1184/666 md:h-auto"
      />
    </Reveal>
    <StoryPart
      title="The brief"
      text="Placeholder text. Two or three sentences on what the business does, who it wanted to reach, and what it asked us to help with."
    />
    <div className="grid gap-6 md:grid-cols-2">
      <Reveal>
        <ImagePlaceholder label={`${name} image 3`} className="aspect-4/5" />
      </Reveal>
      <Reveal delay={0.1}>
        <ImagePlaceholder label={`${name} image 4`} className="aspect-4/5" />
      </Reveal>
    </div>
    <StoryPart
      title="What we made"
      text="Placeholder text. Two or three sentences on the idea behind the work, the main pieces we made, and the choices that shaped how it looks and feels."
    />
    <Reveal>
      <ImagePlaceholder
        label={`${name} image 5`}
        className="h-64 md:aspect-1184/666 md:h-auto"
      />
    </Reveal>
    <StoryPart
      title="Where it ended up"
      text="Placeholder text. One or two sentences on where people can see the work today, and what changed for the business."
    />
  </div>
);

export default ProjectStory;

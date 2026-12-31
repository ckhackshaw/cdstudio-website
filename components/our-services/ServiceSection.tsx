import Link from "next/link";
import { FC } from "react";
import { buttonStyles } from "@/components/ui/Button";
import LineByLine, { LineGroup, Lines } from "@/components/ui/LineByLine";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import { START_A_PROJECT } from "@/lib/navigation";
import { getProject } from "@/lib/projects";
import type { Service } from "@/lib/services";
import AppScreens from "./AppScreens";

interface ServiceSectionProps {
  service: Service;
  /** False until the band above has arrived. */
  ready: boolean;
}

/** One service. Its name shows in the band, which Services keeps at the top. */
const ServiceSection: FC<ServiceSectionProps> = ({ service, ready }) => {
  const { id, name, description, audience, included, projects } = service;
  const [lead, ...others] = projects.map(getProject);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto w-full max-w-400 px-6 md:px-8 scroll-mt-20 pt-14 pb-28 md:scroll-mt-40 md:pt-24 md:pb-40"
    >
      <h2 id={`${id}-title`} className="sr-only">
        {name}
      </h2>
      <LineByLine
        from="below"
        ready={ready}
        className="grid gap-10 md:grid-cols-2 md:gap-12"
      >
        <LineGroup>
          <p className="type-body max-w-130">
            <Lines>{description}</Lines>
          </p>
          <h3 className="type-label mt-10 md:mt-12">
            <Lines>Who it’s for</Lines>
          </h3>
          <p className="type-accent mt-2 max-w-130">
            <Lines>{audience}</Lines>
          </p>
        </LineGroup>
        <LineGroup>
          <h3 className="type-label">
            <Lines>What’s included</Lines>
          </h3>
          <ul className="type-card mt-4 grid gap-3 md:mt-5 md:gap-4 md:text-[1.375rem]">
            {included.map((item) => (
              <li key={item}>
                <Lines>{item}</Lines>
              </li>
            ))}
          </ul>
        </LineGroup>
      </LineByLine>
      {/* On larger screens the band has this button, so here it only shows
          for people moving through the page with a keyboard. */}
      <Reveal ready={ready} className="mt-10 md:mt-0">
        <Link
          href={`${START_A_PROJECT}?service=${id}`}
          aria-label={`Start a project: ${name}`}
          className={`${buttonStyles} md:not-focus-visible:sr-only`}
        >
          Start a project
        </Link>
      </Reveal>

      <div className="mt-18 grid gap-12 md:mt-24">
        <ProjectCard
          project={lead}
          large
          uncover
          revealTitle
          media={id === "apps" ? <AppScreens /> : undefined}
          sizes="(width >= 100rem) 1536px, 100vw"
        />
        {others.length > 0 && (
          <>
            <ul className="grid gap-12 md:grid-cols-2">
              {others.map((project, index) => (
                <li key={project.slug}>
                  <ProjectCard
                    project={project}
                    uncover
                    revealTitle
                    titleDelay={index * 0.12}
                    sizes="(width >= 100rem) 744px, (width >= 48rem) 48vw, 100vw"
                  />
                </li>
              ))}
            </ul>
            <Reveal from="left">
              <TextLink href="/our-work">See all our work</TextLink>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
};

export default ServiceSection;

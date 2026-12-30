import { FC } from "react";
import { buttonStyles } from "@/components/ui/Button";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import TextLink from "@/components/ui/TextLink";
import { START_A_PROJECT } from "@/lib/navigation";
import { getProject } from "@/lib/projects";
import type { Service } from "@/lib/services";
import Link from "next/link";
import AppScreens from "./AppScreens";

/**
 * The coloured band sticks to the top while its service is on screen. The
 * next service's band pushes it away.
 */
const ServiceSection: FC<{ service: Service }> = ({ service }) => {
  const { id, name, description, audience, included, projects } = service;
  const [lead, ...others] = projects.map(getProject);
  const startHref = `${START_A_PROJECT}?service=${id}`;

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <div className="sticky top-0 z-10 bg-band">
        <div className="page-width flex h-20 items-center justify-between gap-8 md:h-40">
          <h2 id={`${id}-title`} className="type-service">
            {name}
          </h2>
          <Link
            href={startHref}
            aria-label={`Start a project: ${name}`}
            className="type-label rounded-full bg-foreground px-5.5 py-3 whitespace-nowrap text-background transition-colors duration-300 hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground max-md:hidden"
          >
            Start a project
          </Link>
        </div>
      </div>

      <div className="page-width pt-14 pb-28 md:pt-24 md:pb-40">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-2 md:gap-12">
            <div>
              <p className="type-body">{description}</p>
              <h3 className="type-label mt-10 md:mt-12">Who it’s for</h3>
              <p className="type-accent mt-2">{audience}</p>
            </div>
            <div>
              <h3 className="type-label">What’s included</h3>
              <ul className="type-card mt-4 grid gap-3 md:mt-5 md:gap-4 md:text-[1.375rem]">
                {included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="md:hidden">
              <Link
                href={startHref}
                aria-label={`Start a project: ${name}`}
                className={buttonStyles}
              >
                Start a project
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-18 grid gap-12 md:mt-24">
          <Reveal>
            <ProjectCard
              project={lead}
              large
              media={id === "apps" ? <AppScreens /> : undefined}
              sizes="(width >= 71.5rem) 1080px, 100vw"
            />
          </Reveal>
          {others.length > 0 && (
            <>
              <ul className="grid gap-12 md:grid-cols-2">
                {others.map((project, index) => (
                  <li key={project.slug}>
                    <Reveal delay={index * 0.12}>
                      <ProjectCard
                        project={project}
                        sizes="(width >= 71.5rem) 516px, (width >= 48rem) 45vw, 100vw"
                      />
                    </Reveal>
                  </li>
                ))}
              </ul>
              <p>
                <TextLink href="/our-work">See all our work</TextLink>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;

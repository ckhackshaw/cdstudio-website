"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { CSSProperties, useRef, useState } from "react";
import { getProject, projectHref } from "@/lib/projects";
import { services } from "@/lib/services";

/** Screens where the band follows the mouse. Everywhere else, it scrolls. */
const FOLLOWS_MOUSE = "(width >= 48rem) and (hover: hover)";

/**
 * One service is open at a time and a coloured band slides to it. Every row
 * has a fixed height when open and when closed, so the list never changes
 * height and nothing jumps under the mouse.
 */
const ServiceList = () => {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 0.5", "end 0.65"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (window.matchMedia(FOLLOWS_MOUSE).matches) return;
    setActive(
      Math.min(services.length - 1, Math.floor(progress * services.length)),
    );
  });

  return (
    <ul
      ref={list}
      style={{ "--active": active } as CSSProperties}
      className="relative [--closed:4.5rem] [--open:24rem] md:[--closed:calc(clamp(3rem,6.67vw,7rem)+2.5rem)] md:[--open:18rem]"
    >
      <li
        aria-hidden
        role="presentation"
        className="absolute inset-x-0 top-0 h-(--open) translate-y-[calc(var(--active)*var(--closed))] bg-band transition-transform duration-500 ease-out motion-reduce:transition-none"
      />
      {services.map(({ id, name, line, projects }, index) => {
        const open = index === active;
        return (
          <li
            key={id}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            className={`relative overflow-hidden transition-[height] duration-500 ease-out motion-reduce:transition-none ${
              open ? "h-(--open)" : "h-(--closed)"
            }`}
          >
            <div className="page-width flex h-full flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
              <h3
                className={`type-service transition-[font-weight,opacity,padding] duration-500 ease-out motion-reduce:transition-none ${
                  open
                    ? "pt-12 md:pt-0"
                    : "pt-3 font-extralight opacity-40 md:pt-0"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`service-${id}`}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="focus-ring cursor-pointer rounded-sm text-left whitespace-nowrap"
                >
                  {name}
                </button>
              </h3>
              <div
                id={`service-${id}`}
                inert={!open}
                className={`flex shrink-0 flex-col items-start gap-5 transition-opacity md:w-80 ${
                  open ? "opacity-100 delay-150 duration-500" : "opacity-0"
                }`}
              >
                <p className="type-body max-w-70">{line}</p>
                <ul className="flex flex-col gap-x-6 gap-y-1 md:flex-row md:flex-wrap">
                  {projects.map(getProject).map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={projectHref(project)}
                        className="focus-ring type-accent-small rounded-sm underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-current"
                      >
                        {project.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/our-services#${id}`}
                  className="focus-ring type-label rounded-sm underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-current"
                >
                  More about {name.toLowerCase()}
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ServiceList;

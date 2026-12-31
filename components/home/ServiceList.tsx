"use client";

import { inView, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { CSSProperties, FC, ReactNode, useEffect, useRef, useState } from "react";
import { getProject, projectHref } from "@/lib/projects";
import { services } from "@/lib/services";
import { slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

/** Screens where the band follows the mouse. Everywhere else, it scrolls. */
const FOLLOWS_MOUSE = "(width >= 48rem) and (hover: hover)";

/** Seconds between the service names, and before the band follows the last. */
const NAME_GAP = 0.12;
const BAND_WAIT = 0.5;

/** One line of a service's details. Lines slide in from the left in turn. */
const Detail: FC<{ lit: boolean; order: number; children: ReactNode }> = ({
  lit,
  order,
  children,
}) => (
  <div
    style={{ transitionDelay: lit ? `${0.25 + order * 0.08}s` : "0s" }}
    className={`transition-[opacity,translate] ease-[cubic-bezier(0.25,0.1,0.25,1)] motion-reduce:transition-none ${
      lit ? "duration-350" : "-translate-x-4 opacity-0 duration-150"
    }`}
  >
    {children}
  </div>
);

/**
 * The names slide in one by one, then a coloured band sweeps across and opens
 * the first. From then on one service is open at a time and the band slides
 * to it. The list keeps the same height throughout, so nothing below it jumps.
 */
const ServiceList = () => {
  const [active, setActive] = useState(0);
  const [arrived, setArrived] = useState(false);
  const calm = useCalmMotion();
  const bandIsIn = calm || arrived;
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

  useEffect(() => {
    if (calm || !list.current) return;
    const names = [...list.current.querySelectorAll("[data-name]")];
    let start = 0;
    let timer: number | undefined;
    const stop = inView(
      names,
      (name) => {
        const now = performance.now() / 1000;
        start = Math.max(now, start + NAME_GAP);
        const delay = start - now;
        slideIn(name, {
          from: "-60px 0",
          duration: 0.9,
          delay,
          ease: [0.2, 0.7, 0.2, 1],
        });
        if (name === names.at(-1)) {
          timer = window.setTimeout(
            () => setArrived(true),
            (delay + BAND_WAIT) * 1000,
          );
        }
      },
      { margin: "0px 0px -8% 0px" },
    );
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [calm]);

  const open = (index: number) => {
    setActive(index);
    setArrived(true);
  };

  return (
    <ul
      ref={list}
      style={
        { "--active": active, "--rows": services.length } as CSSProperties
      }
      className="relative h-[calc(var(--open)+(var(--rows)-1)*var(--closed))] [--closed:4.5rem] [--open:24rem] md:[--closed:calc(clamp(3rem,6.67vw,7rem)+2.5rem)] md:[--open:18rem]"
    >
      <li
        aria-hidden
        role="presentation"
        className="absolute inset-x-0 top-0 h-(--open) translate-y-[calc(var(--active)*var(--closed))] transition-transform duration-500 ease-out motion-reduce:transition-none"
      >
        <div
          className={`h-full origin-left bg-band transition-transform duration-900 ease-[cubic-bezier(0.25,0.1,0.25,1)] motion-reduce:transition-none ${
            bandIsIn ? "" : "scale-x-0"
          }`}
        />
      </li>
      {services.map(({ id, name, line, projects }, index) => {
        const lit = bandIsIn && index === active;
        return (
          <li
            key={id}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            className={`relative overflow-hidden transition-[height] duration-500 ease-out motion-reduce:transition-none ${
              lit ? "h-(--open)" : "h-(--closed)"
            }`}
          >
            <div className="page-width flex h-full flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
              <h3
                className={`type-service transition-[font-weight,opacity,padding] duration-500 ease-out motion-reduce:transition-none ${
                  lit
                    ? "pt-12 md:pt-0"
                    : "pt-3 font-extralight opacity-40 md:pt-0"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={lit}
                  aria-controls={`service-${id}`}
                  onClick={() => open(index)}
                  onFocus={() => open(index)}
                  className="focus-ring cursor-pointer rounded-sm text-left whitespace-nowrap"
                >
                  <span
                    data-name
                    className="inline-block opacity-0 motion-reduce:opacity-100"
                  >
                    {name}
                  </span>
                </button>
              </h3>
              <div
                id={`service-${id}`}
                inert={!lit}
                className="flex shrink-0 flex-col items-start gap-5 md:w-80"
              >
                <Detail lit={lit} order={0}>
                  <p className="type-body max-w-70">{line}</p>
                </Detail>
                <ul className="flex flex-col gap-x-6 gap-y-1 md:flex-row md:flex-wrap">
                  {projects.map(getProject).map((project, order) => (
                    <li key={project.slug}>
                      <Detail lit={lit} order={order + 1}>
                        <Link
                          href={projectHref(project)}
                          className="focus-ring type-accent-small rounded-sm underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-current"
                        >
                          {project.name}
                        </Link>
                      </Detail>
                    </li>
                  ))}
                </ul>
                <Detail lit={lit} order={projects.length + 1}>
                  <Link
                    href={`/our-services#${id}`}
                    className="focus-ring type-label rounded-sm underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-current"
                  >
                    More about {name.toLowerCase()}
                  </Link>
                </Detail>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default ServiceList;

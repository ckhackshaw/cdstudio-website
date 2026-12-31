"use client";

import { inView, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PageIntro from "@/components/ui/PageIntro";
import { START_A_PROJECT } from "@/lib/navigation";
import { services } from "@/lib/services";
import { useCalmMotion } from "@/lib/useCalmMotion";
import ServiceSection from "./ServiceSection";

/** Milliseconds the name waits while the band sweeps across. */
const NAME_WAIT = 450;

/**
 * The page opening, then every service under one coloured band. The band
 * sweeps across once the page title is lit, as it does on Home, and stays at
 * the top. The names slide up through it as each service arrives.
 */
const Services = () => {
  const band = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [swept, setSwept] = useState(false);
  const [named, setNamed] = useState(false);
  const [active, setActive] = useState(0);
  const calm = useCalmMotion();
  const bandIsIn = calm || swept;
  const nameIsIn = calm || named;

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    // Nobody who scrolls straight past the title should have to wait for it.
    if (y > 40) setReady(true);

    const line = window.innerHeight * 0.55;
    const passed = services.filter(({ id }) => {
      const section = document.getElementById(id);
      return section && section.getBoundingClientRect().top <= line;
    }).length;
    setActive(Math.max(0, passed - 1));
  });

  useEffect(() => {
    if (!ready || !band.current) return;
    let timer: number | undefined;
    const stop = inView(
      band.current,
      () => {
        setSwept(true);
        timer = window.setTimeout(() => setNamed(true), NAME_WAIT);
      },
      { amount: 0.5 },
    );
    return () => {
      stop();
      window.clearTimeout(timer);
    };
  }, [ready]);

  const { id, name } = services[active];

  return (
    <>
      <PageIntro
        title="Our services"
        text="Websites, apps, branding and social media, from the first idea to launch and beyond."
        onLit={() => setReady(true)}
      />
      <div>
        <div
          ref={band}
          className="sticky top-0 z-10 h-20 overflow-hidden md:h-40"
        >
          <div
            aria-hidden
            className={`absolute inset-0 origin-left bg-band transition-transform duration-900 ease-[cubic-bezier(0.25,0.1,0.25,1)] motion-reduce:transition-none ${
              bandIsIn ? "" : "scale-x-0"
            }`}
          />
          <div className="mx-auto w-full max-w-400 px-6 md:px-8 relative flex h-full justify-between gap-8">
            {/* Each service has its own heading, so these are only for show. */}
            <div
              aria-hidden
              style={{ translate: `0 ${nameIsIn ? active * -100 : 100}%` }}
              className="type-service h-full whitespace-nowrap transition-[translate] duration-1000 ease-[cubic-bezier(0.45,0,0.15,1)] motion-reduce:transition-none"
            >
              {services.map((service) => (
                <p key={service.id} className="flex h-full items-center">
                  {service.name}
                </p>
              ))}
            </div>
            <div
              className={`self-center transition-[opacity,translate] delay-200 duration-900 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none max-md:hidden ${
                nameIsIn ? "" : "translate-x-15 opacity-0"
              }`}
            >
              <Link
                href={`${START_A_PROJECT}?service=${id}`}
                aria-label={`Start a project: ${name}`}
                className="type-label block rounded-full bg-foreground px-5.5 py-3 whitespace-nowrap text-background transition-colors duration-300 hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                Start a project
              </Link>
            </div>
          </div>
        </div>
        {services.map((service) => (
          <ServiceSection key={service.id} service={service} ready={nameIsIn} />
        ))}
      </div>
    </>
  );
};

export default Services;

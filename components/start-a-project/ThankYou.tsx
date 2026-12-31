"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import PageTitle from "@/components/ui/PageTitle";
import Reveal from "@/components/ui/Reveal";

/** Replaces the form once it has been sent, as the light fills the page. */
const ThankYou = () => {
  const message = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    message.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="flex min-h-[calc(100svh-5.65rem)] items-center pt-24 pb-24">
      <div
        ref={message}
        tabIndex={-1}
        className="mx-auto w-full max-w-400 px-6 outline-none md:px-8"
      >
        <PageTitle text="Thank you" delay={0.6} onLit={() => setLit(true)} />
        <Reveal from="left" ready={lit}>
          <p className="type-body mt-4 mb-8 max-w-110 md:mt-6">
            We’ve got your project and we’ll reply within three working days.
          </p>
        </Reveal>
        <Reveal from="left" ready={lit} delay={0.15}>
          <Button href="/our-work">See our work</Button>
        </Reveal>
      </div>
    </section>
  );
};

export default ThankYou;

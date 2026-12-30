"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import PageTitle from "@/components/ui/PageTitle";

/** Replaces the form once it has been sent. The glow is fully lit. */
const ThankYou = () => {
  const message = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    message.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="relative flex min-h-[calc(100svh-5.65rem)] items-center overflow-hidden pt-24 pb-24">
      <div
        aria-hidden
        className="glow absolute top-[-15.5rem] left-[-8.75rem] size-220 md:top-[-26.25rem] md:right-[-32.5rem] md:left-auto md:h-320 md:w-385"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-60 bg-linear-to-b from-transparent to-background"
      />
      <div
        ref={message}
        tabIndex={-1}
        className="relative mx-auto w-full max-w-400 px-6 outline-none md:px-8"
      >
        <PageTitle text="Thank you" />
        <p className="type-body mt-4 mb-8 max-w-110 md:mt-6">
          We’ve got your project and we’ll reply within three working days.
        </p>
        <Button href="/our-work">See our work</Button>
      </div>
    </section>
  );
};

export default ThankYou;

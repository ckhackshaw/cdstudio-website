"use client";

import { FC, useState } from "react";
import PageTitle from "./PageTitle";
import Reveal from "./Reveal";

interface PageIntroProps {
  title: string;
  text: string;
  /** Called once the light has crossed the title. */
  onLit?: () => void;
}

/**
 * The opening of an inner page: a title, one line that waits for the title's
 * light, and a soft glow.
 */
const PageIntro: FC<PageIntroProps> = ({ title, text, onLit }) => {
  const [lit, setLit] = useState(false);

  return (
    <section className="relative overflow-hidden pt-40 pb-18 md:pt-55 md:pb-30">
      <div
        aria-hidden
        className="glow glow-on absolute top-[-13.75rem] left-2.5 size-180 opacity-60 md:top-[-18.75rem] md:right-[-25rem] md:left-auto md:h-225 md:w-275 md:opacity-50"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-30 bg-linear-to-b from-transparent to-background md:h-40"
      />
      <div className="relative mx-auto max-w-400 px-6 md:px-8">
        <PageTitle
          text={title}
          onLit={() => {
            setLit(true);
            onLit?.();
          }}
        />
        <Reveal from="left" ready={lit}>
          <p className="type-body mt-4 max-w-110 md:mt-6">{text}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default PageIntro;

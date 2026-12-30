import { FC } from "react";
import PageTitle from "./PageTitle";
import Reveal from "./Reveal";

/** The opening of an inner page: a title, one line and a soft glow. */
const PageIntro: FC<{ title: string; text: string }> = ({ title, text }) => (
  <section className="relative overflow-hidden pt-40 pb-18 md:pt-55 md:pb-30">
    <div
      aria-hidden
      className="glow absolute top-[-13.75rem] left-2.5 size-180 opacity-60 md:top-[-18.75rem] md:right-[-25rem] md:left-auto md:h-225 md:w-275 md:opacity-50"
    />
    <div
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-30 bg-linear-to-b from-transparent to-background md:h-40"
    />
    <div className="relative mx-auto max-w-400 px-6 md:px-8">
      <PageTitle text={title} />
      <Reveal delay={0.4}>
        <p className="type-body mt-4 max-w-110 md:mt-6">{text}</p>
      </Reveal>
    </div>
  </section>
);

export default PageIntro;

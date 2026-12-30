import PageTitle from "@/components/ui/PageTitle";
import Reveal from "@/components/ui/Reveal";
import { beliefs } from "@/lib/about";

const Intro = () => (
  <section className="relative overflow-hidden pt-40 pb-28 md:pt-65 md:pb-40">
    <div
      aria-hidden
      className="glow absolute top-[-10rem] left-2.5 size-180 opacity-60 md:top-[-15rem] md:right-[-32.5rem] md:left-auto md:h-295 md:w-345"
    />
    <div
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-45 bg-linear-to-b from-transparent to-background md:h-65"
    />
    <div className="relative mx-auto max-w-400 px-6 md:px-8">
      <PageTitle text={"Two people.\nOne studio."} />
      <div className="mt-18 grid gap-10 md:mt-40 md:grid-cols-3 md:gap-12">
        {beliefs.map(({ title, text }, index) => (
          <Reveal key={title} delay={index * 0.12}>
            <h2 className="type-card">{title}</h2>
            <p className="type-body mt-3 md:mt-5">{text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Intro;

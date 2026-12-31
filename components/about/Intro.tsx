import Beliefs from "./Beliefs";

const Intro = () => (
  <section className="relative overflow-hidden pt-40 pb-28 md:pt-65 md:pb-40">
    <div
      aria-hidden
      className="glow glow-on absolute top-[-10rem] left-2.5 size-180 opacity-60 md:top-[-15rem] md:right-[-32.5rem] md:left-auto md:h-295 md:w-345"
    />
    <div
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-45 bg-linear-to-b from-transparent to-background md:h-65"
    />
    <div className="relative mx-auto max-w-400 px-6 md:px-8">
      <Beliefs />
    </div>
  </section>
);

export default Intro;

import Button from "@/components/ui/Button";
import GrowingGlow from "@/components/ui/GrowingGlow";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import { START_A_PROJECT } from "@/lib/navigation";

/** Closes every page except Start a Project. */
const ContactSection = () => (
  <section className="relative h-170 overflow-hidden md:h-200">
    <GrowingGlow>
      <div className="glow absolute top-[8.25rem] left-[-4.375rem] h-185 w-205 opacity-85 md:top-1/2 md:right-[-32.5rem] md:left-auto md:h-295 md:w-345 md:translate-y-[calc(-50%+1.25rem)]" />
      <div className="glow absolute top-[18.75rem] left-[10rem] h-97.5 w-105 opacity-55 [--glow-color:var(--accent)] md:top-1/2 md:right-[-18.75rem] md:left-auto md:h-155 md:w-175 md:translate-y-[calc(-50%+2.5rem)] md:opacity-60" />
    </GrowingGlow>
    <div
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-45 bg-linear-to-b from-transparent to-background md:h-65"
    />
    <div className="relative mx-auto flex h-full max-w-400 flex-col items-start gap-7 px-6 pt-30 md:justify-center md:gap-8 md:px-8 md:pt-0">
      <ScrollHeadline
        text="Let’s connect"
        className="type-headline max-w-[5em] md:max-w-none"
      />
      <Reveal className="flex flex-col items-start gap-7 md:gap-8">
        <p className="type-body max-w-80 md:max-w-110">
          Tell us about your business and who you want to reach. We’ll help you
          connect the dots.
        </p>
        <Button href={START_A_PROJECT}>Start a project</Button>
      </Reveal>
    </div>
  </section>
);

export default ContactSection;

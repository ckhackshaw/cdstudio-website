import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import ProcessSteps from "./ProcessSteps";

const Process = () => (
  <section className="overflow-x-clip py-28 md:py-40">
    <div className="page-width">
      <ScrollHeadline text="How we work" className="type-statement" />
      <Reveal>
        <p className="type-body mt-4 max-w-110 md:mt-6">
          Five steps, from first chat to launch. You’ll know where things are
          and what comes next.
        </p>
      </Reveal>
      <ProcessSteps />
    </div>
  </section>
);

export default Process;

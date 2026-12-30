import ContactSection from "@/components/layout/ContactSection";
import PageIntro from "@/components/ui/PageIntro";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import Featured from "./Featured";
import ProjectGrid from "./ProjectGrid";

/** Shared by /our-work and each project's own address, /our-work/[slug]. */
const OurWork = () => (
  <>
    <PageIntro
      title="Our work"
      text="Brands, websites, apps and campaigns, made with the businesses behind them."
    />
    <Featured />
    <section className="page-width py-28 md:pt-60 md:pb-40">
      <ScrollHeadline text="More projects" className="type-statement" />
      <Reveal>
        <p className="type-body mt-4 md:mt-6">
          Choose a project to see what we did.
        </p>
      </Reveal>
      <ProjectGrid />
    </section>
    <ContactSection />
  </>
);

export default OurWork;

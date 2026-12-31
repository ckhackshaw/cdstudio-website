import ContactSection from "@/components/layout/ContactSection";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import Opening from "./Opening";
import ProjectGrid from "./ProjectGrid";

/** Shared by /our-work and each project's own address, /our-work/[slug]. */
const OurWork = () => (
  <>
    <Opening />
    <section className="page-width py-28 md:pt-60 md:pb-40">
      <ScrollHeadline text="More projects" className="type-statement">
        <p className="type-body mt-4 md:mt-6">
          Choose a project to see what we did.
        </p>
      </ScrollHeadline>
      <ProjectGrid />
    </section>
    <ContactSection />
  </>
);

export default OurWork;

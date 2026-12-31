import { ComponentType, CSSProperties, FC } from "react";
import ContactSection from "@/components/layout/ContactSection";
import { caseStudies } from "@/lib/caseStudies";
import { getProject } from "@/lib/projects";
import Opening from "./Opening";
import OriginalFlava from "./OriginalFlava";
import { SectionBar, SideMenu } from "./StudyMenu";
import UncleJohns from "./UncleJohns";

const content: Record<string, ComponentType> = {
  "original-flava": OriginalFlava,
  "uncle-johns-bakery": UncleJohns,
};

/** Puts the chosen study first, then the rest in their usual order. */
const startingWith = (slug?: string) => [
  ...caseStudies.filter((study) => study.slug === slug),
  ...caseStudies.filter((study) => study.slug !== slug),
];

/** Every case study, one after another, on one page. */
const CaseStudies: FC<{ start?: string }> = ({ start }) => (
  <>
    {startingWith(start).map((study, index) => {
      const project = getProject(study.slug);
      const Content = content[study.slug];
      if (!Content) throw new Error(`No case study content: ${study.slug}`);

      return (
        <article
          key={study.slug}
          id={study.slug}
          className="overflow-x-clip"
          // The project's colour marks the current section and links.
          style={
            {
              "--study":
                project.colors?.light ??
                project.colors?.paper ??
                "var(--accent)",
            } as CSSProperties
          }
        >
          <Opening project={project} first={index === 0} />
          <SectionBar study={study} />
          <div className="mx-auto grid max-w-360 px-6 pt-18 pb-28 md:px-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-22 lg:py-40">
            <SideMenu study={study} />
            <div className="grid min-w-0 grid-cols-1 gap-28 lg:gap-50">
              <Content />
            </div>
          </div>
        </article>
      );
    })}
    <ContactSection />
  </>
);

export default CaseStudies;

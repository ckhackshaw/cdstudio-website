import { ComponentType, CSSProperties, FC } from "react";
import ContactSection from "@/components/layout/ContactSection";
import { caseStudies, studyColor } from "@/lib/caseStudies";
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

/**
 * Every case study, one after another, on one page. The first one opens across
 * the full width. One menu then stays beside all of them, so the openings of
 * the others sit in the same column as their content.
 */
const CaseStudies: FC<{ start?: string }> = ({ start }) => {
  const studies = startingWith(start);

  return (
    <>
      <div id={studies[0].slug}>
        <Opening project={getProject(studies[0].slug)} first />
      </div>
      <div className="overflow-x-clip">
        <SectionBar studies={studies} />
        <div className="mx-auto grid max-w-360 px-6 pt-18 pb-28 md:px-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-22 lg:py-40">
          <SideMenu studies={studies} />
          <div className="grid min-w-0 grid-cols-1 gap-28 lg:gap-50">
            {studies.map(({ slug }, index) => {
              const project = getProject(slug);
              const Content = content[slug];
              if (!Content) throw new Error(`No case study content: ${slug}`);

              return (
                <article
                  key={slug}
                  id={index > 0 ? slug : undefined}
                  aria-label={project.name}
                  className="grid scroll-mt-20 grid-cols-1 gap-28 lg:scroll-mt-16 lg:gap-50"
                  // The project's colour marks its links and lines.
                  style={{ "--study": studyColor(project) } as CSSProperties}
                >
                  {index > 0 && <Opening project={project} />}
                  <Content />
                </article>
              );
            })}
          </div>
        </div>
      </div>
      <ContactSection />
    </>
  );
};

export default CaseStudies;

import type { AppScreen } from "@/components/ui/PhoneMockup";
import type { Project } from "@/lib/projects";

export interface CaseStudySection {
  id: string;
  name: string;
}

export interface CaseStudy {
  /** The project's slug in lib/projects.ts, and the end of its address. */
  slug: string;
  sections: CaseStudySection[];
}

/*
 * To add a case study: add it here, add its content component to
 * components/case-studies/CaseStudies.tsx, and set `caseStudy` and `colors`
 * on the project in lib/projects.ts. The menu and address follow.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "original-flava",
    sections: [
      { id: "overview", name: "Overview" },
      { id: "the-challenge", name: "The challenge" },
      { id: "the-design", name: "The design" },
      { id: "the-app", name: "The app" },
      { id: "the-website", name: "The website" },
      { id: "the-results", name: "The results" },
    ],
  },
  {
    slug: "uncle-johns-bakery",
    sections: [
      { id: "overview", name: "Overview" },
      { id: "the-challenge", name: "The challenge" },
      { id: "the-idea", name: "The idea" },
      { id: "the-posts", name: "The posts" },
      { id: "the-campaign", name: "The campaign" },
      { id: "the-results", name: "The results" },
    ],
  },
];

/** Section ids include the project, because every study shares one page. */
export const sectionId = (slug: string, id: string) => `${slug}-${id}`;

/** The colour that marks a study's links and lines on the dark page. */
export const studyColor = ({ colors }: Project) =>
  colors?.light ?? colors?.paper ?? "var(--accent)";

export interface AppFeature {
  name: string;
  text: string;
  screen: AppScreen;
}

// PLACEHOLDER COPY: only "Find it" has wording from the design. The other
// three lines are stand-ins.
export const appFeatures: AppFeature[] = [
  {
    name: "Find it",
    text: "Search by dish, ingredient or how much time you have.",
    screen: "find",
  },
  {
    name: "Shop for it",
    text: "Turn any recipe into a shopping list, and tick things off as you go.",
    screen: "shopping",
  },
  {
    name: "Cook it",
    text: "Follow one clear step at a time, with buttons big enough for busy hands.",
    screen: "cook",
  },
  {
    name: "Save it",
    text: "Keep the dishes you love, ready for next time.",
    screen: "plate",
  },
];

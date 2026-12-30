import type { Metadata } from "next";
import CaseStudies from "@/components/case-studies/CaseStudies";
import { caseStudies } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "A closer look at how we work, from the first problem to the finished app and website.",
  // With one study, this page and the study's own address are the same.
  alternates:
    caseStudies.length === 1
      ? { canonical: `/case-studies/${caseStudies[0].slug}` }
      : undefined,
};

export default function CaseStudiesPage() {
  return <CaseStudies />;
}

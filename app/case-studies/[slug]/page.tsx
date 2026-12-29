import type { Metadata } from "next";
import CaseStudies from "@/components/case-studies/CaseStudies";
import { caseStudies } from "@/lib/caseStudies";
import { getProject } from "@/lib/projects";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  caseStudies.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: CaseStudyPageProps): Promise<Metadata> => {
  const { slug, name, summary } = getProject((await params).slug);
  return {
    title: `${name} case study`,
    description: summary,
    alternates: { canonical: `/case-studies/${slug}` },
  };
};

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  return <CaseStudies start={(await params).slug} />;
}

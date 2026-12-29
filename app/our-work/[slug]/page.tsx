import type { Metadata } from "next";
import OurWork from "@/components/our-work/OurWork";
import { getProject, projects } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: ProjectPageProps): Promise<Metadata> => {
  const { name, summary } = getProject((await params).slug);
  return { title: name, description: summary };
};

/** The Our Work page with this project's window open. */
export default function ProjectPage() {
  return <OurWork />;
}

import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { START_A_PROJECT } from "@/lib/navigation";
import { projectHref, projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

const pages = [
  "",
  "/about",
  "/our-work",
  // Until there is a second study, this page points to the first one.
  ...(caseStudies.length > 1 ? ["/case-studies"] : []),
  "/our-services",
  START_A_PROJECT,
  ...projects.map(projectHref),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `${SITE_URL}${path}` }));
}

export interface Service {
  /** Used in links, such as /our-services#websites. */
  id: string;
  name: string;
  /** One short line, shown on Home. */
  line: string;
  /** Slugs from lib/projects.ts. */
  projects: string[];
}

export const services: Service[] = [
  {
    id: "websites",
    name: "Websites",
    line: "Sites people remember, and come back to.",
    projects: ["original-flava", "dough-bakehouse", "kings-church"],
  },
  {
    id: "apps",
    name: "Apps",
    line: "Your business, in your customer’s pocket.",
    projects: ["original-flava"],
  },
  {
    id: "branding",
    name: "Branding",
    line: "A look and a voice people recognise as yours.",
    projects: ["the-gym-kitchen", "bluebell-building-group", "six33"],
  },
  {
    id: "social-media",
    name: "Social media",
    line: "Content that gives people a reason to follow.",
    projects: ["uncle-johns-bakery"],
  },
];

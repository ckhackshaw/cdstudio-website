export interface Service {
  /** Used in links, such as /our-services#websites. */
  id: string;
  name: string;
  /** One short line, shown on Home. */
  line: string;
  description: string;
  audience: string;
  included: string[];
  /** Slugs from lib/projects.ts. */
  projects: string[];
}

export const services: Service[] = [
  {
    id: "websites",
    name: "Websites",
    line: "Sites people remember, and come back to.",
    description:
      "We design and build websites that load quickly, are easy to use and look like you. Every page gives your visitors a clear next step.",
    audience: "Businesses that need a first website, or a better one.",
    included: [
      "Website design",
      "Website development",
      "Works on every screen",
      "Set up for search engines",
    ],
    projects: ["original-flava", "dough-bakehouse", "kings-church"],
  },
  {
    id: "apps",
    name: "Apps",
    line: "Your business, in your customer’s pocket.",
    description:
      "We turn an idea into an app people want to keep on their phone. We plan it with you, design every screen and build it.",
    audience: "Businesses with an idea their customers would use often.",
    included: [
      "App planning",
      "App design",
      "App development",
      "Launch in the app stores",
    ],
    projects: ["original-flava"],
  },
  {
    id: "branding",
    name: "Branding",
    line: "A look and a voice people recognise as yours.",
    description:
      "We give your business a look and a voice that people recognise. It works everywhere, from your logo to your packaging.",
    audience: "New businesses, and ones that have outgrown their look.",
    included: [
      "Design",
      "Strategy and direction",
      "Brand guidelines",
      "Packaging",
    ],
    projects: ["the-gym-kitchen", "bluebell-building-group", "six33"],
  },
  {
    id: "social-media",
    name: "Social media",
    line: "Content that gives people a reason to follow.",
    description:
      "We plan, design and post content that sounds like you, so your customers hear from you often and have a reason to reply.",
    audience: "Businesses that are too busy to post every week.",
    included: [
      "Content planning",
      "Post design",
      "Posting and scheduling",
      "Monthly summary",
    ],
    projects: ["uncle-johns-bakery"],
  },
];

export interface OtherService {
  name: string;
  /** One line, or a list of the parts it covers. */
  details: string | string[];
}

export const otherServices: OtherService[] = [
  {
    name: "Website management",
    details:
      "Updates, backups and fixes, so you don’t have to think about them.",
  },
  { name: "SEO", details: "Helping people find you when they search." },
  {
    name: "Campaigns",
    details: "One idea, carried across everything your customers see.",
  },
  { name: "Print", details: "Brochures, menus, posters and more." },
  {
    name: "Consultancy",
    details: [
      "Advisory support",
      "Market strategy",
      "Growth roadmapping",
      "Social and cultural impact",
      "Inclusive positioning",
    ],
  },
];

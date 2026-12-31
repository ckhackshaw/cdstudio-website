export interface Project {
  slug: string;
  name: string;
  /** Short name used where space is tight, such as the featured panels. */
  shortName?: string;
  /** Type of work, shown under the project name. */
  work: string;
  /** Two or three sentences for the project window. */
  summary: string;
  /** Missing until a real photo is supplied; a labelled blank is shown. */
  image?: string;
  alt?: string;
  /** Shows a "Visit the website" link in the project window. */
  website?: string;
  caseStudy?: string;
  /** The project's own colours, for full-colour rooms and panels. */
  colors?: {
    paper: string;
    ink: string;
    /** For links and lines on the dark page, when paper is too dark to see. */
    light?: string;
  };
}

/** PLACEHOLDER CHOICE: Craig still has to agree which projects lead. */
export const featured = [
  {
    slug: "original-flava",
    line: "A recipe app and website that put Caribbean cooking in your pocket.",
    /** Keeps faces in view in the wide crop. */
    focus: "object-top",
  },
  {
    slug: "uncle-johns-bakery",
    line: "Social posts for a family bakery that is proud of its roots.",
    focus: "object-center",
  },
];

// PLACEHOLDER COPY: the summaries are stand-ins until the final wording is
// agreed. The images are 391 x 330 with rounded corners baked in, so they are
// scaled up slightly (see ProjectImage) until larger photos arrive.
export const projects: Project[] = [
  {
    slug: "original-flava",
    name: "Original Flava",
    work: "App and website",
    summary:
      "Original Flava shares Caribbean cooking with home cooks everywhere. We designed the brand, the website and an app that puts the recipes in your pocket.",
    image: "/ofc.png",
    alt: "Original Flava founders Craig and Shaun McAnuff smiling in branded aprons",
    caseStudy: "/case-studies/original-flava",
    colors: { paper: "#f5b52e", ink: "#1c1000" },
  },
  {
    slug: "uncle-johns-bakery",
    name: "Uncle John’s Bakery",
    shortName: "Uncle John’s",
    work: "Social media",
    summary:
      "Uncle John’s is a family bakery that is proud of its roots. We design the social posts that share its story and its bread with the people who love it.",
    image: "/ujb.png",
    alt: "Uncle John's Bakery social posts shown on three phones",
    caseStudy: "/case-studies/uncle-johns-bakery",
    colors: { paper: "#17420b", ink: "#fff6dc", light: "#8fc96b" },
  },
  {
    slug: "the-gym-kitchen",
    name: "The Gym Kitchen",
    work: "Branding, design",
    summary:
      "The Gym Kitchen makes ready meals for people who care about what they eat. We created the brand and carried it across the packaging, so the range is easy to spot on the shelf and each meal is easy to tell apart.",
    image: "/tgk.png",
    alt: "The Gym Kitchen piri piri chicken ready meal in its red packaging",
  },
  {
    slug: "bluebell-building-group",
    name: "Bluebell Building Group",
    work: "Branding",
    summary:
      "Bluebell Building Group needed a brand that looks as solid as its work. We designed an identity that is clear on paper, on site and on screen.",
  },
  {
    slug: "dough-bakehouse",
    name: "Dough Bakehouse",
    work: "Branding, web design",
    summary:
      "Dough Bakehouse wanted people to feel the warmth of the shop before they walked in. We designed the brand and a website to match.",
    image: "/dbh.png",
    alt: "The Dough Bakehouse website homepage",
  },
  {
    slug: "kings-church",
    name: "King’s Church",
    work: "Branding, design, web design",
    summary:
      "King’s Church wanted newcomers to feel welcome from the first click. We designed the brand, printed material and website as one family.",
  },
  {
    slug: "joy-of-carnival",
    name: "Joy of Carnival",
    work: "Brand activation, design",
    summary:
      "Joy of Carnival brought Guinness and Original Flava together to celebrate carnival. We designed the look of the event, from the signs to the stage.",
    image: "/joc.png",
    alt: "A group of friends posing under the Joy of Carnival sign",
  },
  {
    slug: "six33",
    name: "Six33",
    work: "Branding, design, web design",
    summary:
      "Six33 needed one clear identity across everything it does. We designed the brand and carried it through to the website.",
  },
  {
    slug: "saint-francis-xavier",
    name: "Saint Francis Xavier",
    work: "Design",
    summary:
      "Saint Francis Xavier Sixth Form wanted a prospectus that students would want to open. We designed a course guide that feels made for them.",
    image: "/sfx.png",
    alt: "Stack of pink Saint Francis Xavier course guides",
  },
  {
    slug: "guinness-x-original-flava",
    name: "Guinness x Original Flava",
    work: "Video production",
    summary:
      "Guinness and Original Flava teamed up to celebrate good food and good company. We produced the video that brought the two together.",
  },
];

export const getProject = (slug: string): Project => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
};

/** The case study if there is one, otherwise the project window on Our Work. */
export const projectHref = (project: Project) =>
  project.caseStudy ?? `/our-work/${project.slug}`;

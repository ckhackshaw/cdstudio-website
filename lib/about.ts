// PLACEHOLDER COPY: all wording on the About page is a stand-in until the
// final copy is agreed.

export const beliefs = [
  {
    title: "Who we are",
    text: "CD Studio is a branding and digital agency. We help businesses connect with their customers and potential customers.",
  },
  {
    title: "What we believe",
    text: "Good design brings people closer to a business, and gives them a reason to stay.",
  },
  {
    title: "How we started",
    text: "CD Studio began as Craig Dean Studio. Today Courtney and Craig run it together, with branding, websites and apps under one roof.",
  },
];

export interface Person {
  name: string;
  role: string;
  bio: string;
  usuallyFound: string;
  /** Paths in /public. A labelled blank is shown until they are added. */
  photo?: string;
  /** Shown on hover, or when the photo is tapped. */
  relaxedPhoto?: string;
}

export const people: Person[] = [
  {
    name: "Courtney",
    role: "Digital Director",
    bio: "Courtney looks after the digital side, from first sketch to finished build. If it lives on a screen, it goes through Courtney.",
    usuallyFound: "Usually found: moving a button two pixels to the left.",
  },
  {
    name: "Craig",
    role: "Creative Director",
    bio: "Craig leads the creative side, from brand ideas to the final look. If it needs a strong idea, it starts with Craig.",
    usuallyFound: "Usually found: asking for one more version, just to see.",
  },
];

export const steps = [
  {
    name: "Discover",
    text: "We learn about your business, your customers and what you need.",
  },
  {
    name: "Direction",
    text: "We agree the idea and the look before designing everything.",
  },
  { name: "Design", text: "You see real pages, not descriptions." },
  {
    name: "Build",
    text: "We turn the designs into a fast, working site or app.",
  },
  { name: "Launch and support", text: "We go live and stay on hand." },
];

export interface Client {
  name: string;
  /** Light, single-colour logo for dark backgrounds. */
  light: string;
  colour: string;
}

// PLACEHOLDERS: the Original Flava logo stands in for all eight until the real
// logos arrive, with permission to use them.
export const clients: Client[] = Array.from({ length: 8 }, (_, index) => ({
  name: `Client ${index + 1} (placeholder logo)`,
  light: "/clients/placeholder-light.png",
  colour: "/clients/placeholder-colour.png",
}));

import CountUp from "@/components/ui/CountUp";
import LineByLine, { LineGroup, Lines } from "@/components/ui/LineByLine";
import PhoneMockup from "@/components/ui/PhoneMockup";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import TextLink from "@/components/ui/TextLink";
import { appFeatures, sectionId } from "@/lib/caseStudies";
import { getProject } from "@/lib/projects";
import AppStage from "./AppStage";
import SlidingPhone from "./SlidingPhone";
import StudyImage from "./StudyImage";
import StudySection from "./StudySection";

// PLACEHOLDER COPY AND IMAGES throughout, until the real content arrives.
const facts = [
  { name: "What we did", value: "Branding, app, website" },
  { name: "Who it’s for", value: "Home cooks" },
];

const decisions = [
  {
    title: "Colour that feels like home",
    text: "A bright yellow, taken from the kitchen and not the screen.",
  },
  {
    title: "Made for busy hands",
    text: "Large buttons and clear steps, easy to use while you cook.",
  },
];

// PLACEHOLDER NUMBERS, made up to look like dummies. Never launch with these:
// replace them with real, confirmed results or remove the list.
const results = [
  { name: "Downloads", value: "12K" },
  { name: "App store rating", value: "3.4" },
  { name: "Reviews", value: "567" },
];

const { slug, website } = getProject("original-flava");

const OriginalFlava = () => (
  <>
    <section
      id={sectionId(slug, "overview")}
      className="scroll-mt-28 lg:scroll-mt-16"
    >
      <ScrollHeadline
        text="Caribbean cooking, made easy to find and share."
        className="type-statement max-w-220"
      />
      <Reveal>
        <p className="type-body mt-4 max-w-150 md:mt-14">
          Original Flava bring Caribbean food to home cooks everywhere. We
          designed and built an app and a website that put their recipes in one
          place.
        </p>
      </Reveal>
      <LineByLine>
        <dl className="mt-10 flex flex-col gap-6 md:mt-14 md:flex-row md:gap-24">
          {facts.map(({ name, value }) => (
            <LineGroup key={name}>
              <dt className="type-label">
                <Lines>{name}</Lines>
              </dt>
              <dd className="type-accent mt-2">
                <Lines>{value}</Lines>
              </dd>
            </LineGroup>
          ))}
        </dl>
      </LineByLine>
    </section>

    <StudySection
      id={sectionId(slug, "the-challenge")}
      title="The challenge"
      text="The recipes were loved, but they were spread across books, videos and social posts. People needed one place to find a dish, shop for it and cook it."
    >
      <StudyImage
        label="The challenge image"
        className="h-64 md:aspect-1048/620 md:h-auto"
      />
    </StudySection>

    <StudySection
      id={sectionId(slug, "the-design")}
      title="The design"
      text="We started with the food. Warm colour, big photography and simple screens keep the attention on the cooking."
    >
      <div className="grid gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-14">
        <StudyImage
          label="Branding image"
          className="h-64 md:col-span-2 md:aspect-1048/620 md:h-auto"
        />
        <StudyImage
          label="App screens image"
          className="aspect-5/6"
        />
        <StudyImage
          label="Website image"
          delay={0.12}
          className="h-64 md:aspect-5/6 md:h-auto"
        />
      </div>
      <ul className="grid gap-8 md:grid-cols-2 md:gap-12">
        {decisions.map(({ title, text }, index) => (
          <li key={title}>
            <Reveal delay={index * 0.12}>
              <h3 className="type-card md:text-[1.375rem]">{title}</h3>
              <p className="type-body mt-3 max-w-105">{text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </StudySection>

    <StudySection
      id={sectionId(slug, "the-app")}
      title="The app"
      text="From picking a dish to putting it on the table, the app stays with you all the way."
    >
      <AppStage features={appFeatures} />
    </StudySection>

    <StudySection
      id={sectionId(slug, "the-website")}
      title="The website"
      text="The website lets people discover a recipe on a big screen, then take it into the kitchen on their phone."
    >
      <SlidingPhone
        image={
          <StudyImage
            label="Website home page image"
            className="h-64 md:aspect-900/580 md:h-auto md:w-[86%]"
          />
        }
        phone={<PhoneMockup screen="recipe" className="w-full" />}
      />
      <div className="grid gap-6 md:grid-cols-2 md:gap-12">
        <StudyImage
          label="Recipe page image"
          className="h-64 md:aspect-5/4 md:h-auto"
        />
        <StudyImage
          label="Shop page image"
          delay={0.12}
          className="h-64 md:aspect-5/4 md:h-auto"
        />
      </div>
      {website && (
        <p>
          <TextLink href={website} className="text-(--study)">
            Visit the website
          </TextLink>
        </p>
      )}
    </StudySection>

    <StudySection
      id={sectionId(slug, "the-results")}
      title="The results"
      text="A short summary of what changed for Original Flava goes here."
    >
      <dl className="grid gap-6 md:grid-cols-3 md:gap-12">
        {results.map(({ name, value }, index) => (
          <Reveal
            key={name}
            delay={index * 0.12}
            className="flex flex-row-reverse items-center justify-end gap-4 md:flex-col-reverse md:items-start md:gap-2"
          >
            <dt className="type-label">{name}</dt>
            <dd className="type-statement max-md:w-30">
              <CountUp value={value} delay={index * 0.12} />
            </dd>
          </Reveal>
        ))}
      </dl>
      <Reveal>
        <figure className="max-w-200 md:my-6">
          <blockquote className="type-accent">
            The client quote goes here. Two or three sentences in their own words,
            about working together and what it did for them.
          </blockquote>
          <figcaption className="type-label mt-4">Name, role</figcaption>
        </figure>
      </Reveal>
      <StudyImage
        label="Closing image"
        className="h-64 md:aspect-1048/620 md:h-auto"
      />
    </StudySection>
  </>
);

export default OriginalFlava;

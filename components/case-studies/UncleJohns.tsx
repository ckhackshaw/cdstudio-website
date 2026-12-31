import Reveal from "@/components/ui/Reveal";
import { sectionId } from "@/lib/caseStudies";
import { getProject } from "@/lib/projects";
import PostWall from "./PostWall";
import StudyImage from "./StudyImage";
import StudyOverview from "./StudyOverview";
import StudyResults from "./StudyResults";
import StudySection from "./StudySection";

// PLACEHOLDER COPY AND IMAGES throughout, until the real content arrives. Only
// the overview text is ours already: it is the project's own summary.
const { slug, summary, work } = getProject("uncle-johns-bakery");

const decisions = [
  {
    title: "First design choice",
    text: "Placeholder text. One sentence on a choice we made, and why.",
  },
  {
    title: "Second design choice",
    text: "Placeholder text. One sentence on another choice, and why.",
  },
];

const posts = [
  ["Post 1", "Post 2", "Post 3", "Post 4", "Post 5", "Post 6"],
  ["Post 7", "Post 8", "Post 9", "Post 10", "Post 11", "Post 12"],
];

// PLACEHOLDER NUMBERS, made up to look like dummies. Never launch with these:
// replace them with real, confirmed results or remove the list.
const results = [
  { name: "New followers", value: "1.2K" },
  { name: "People reached", value: "345K" },
  { name: "Posts made", value: "678" },
];

const UncleJohns = () => (
  <>
    <StudyOverview
      id={sectionId(slug, "overview")}
      title="A short line about the work goes here."
      text={summary}
      facts={[
        { name: "What we did", value: work },
        { name: "Who it’s for", value: "Audience goes here" },
      ]}
    />

    <StudySection
      id={sectionId(slug, "the-challenge")}
      title="The challenge"
      text="Placeholder text. Two or three sentences on where the bakery was before we started, and what it needed help with."
    >
      <StudyImage
        label="The challenge image"
        className="h-64 md:aspect-1048/620 md:h-auto"
      />
    </StudySection>

    <StudySection
      id={sectionId(slug, "the-idea")}
      title="The idea"
      text="Placeholder text. Two or three sentences on the idea that ties all of the posts together."
    >
      <div className="grid gap-6 md:grid-cols-2 md:gap-12">
        <StudyImage label="Idea image 1" className="aspect-5/6" />
        <StudyImage label="Idea image 2" delay={0.12} className="aspect-5/6" />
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
      id={sectionId(slug, "the-posts")}
      title="The posts"
      text="Placeholder text. One or two sentences on what we post, how often, and what holds it all together."
    >
      <Reveal>
        <PostWall rows={posts} />
      </Reveal>
    </StudySection>

    <StudySection
      id={sectionId(slug, "the-campaign")}
      title="The campaign"
      text="Placeholder text. Two or three sentences on one campaign worth a closer look."
    >
      <StudyImage
        label="Campaign image"
        className="h-64 md:aspect-1048/620 md:h-auto"
      />
      <div className="grid gap-6 md:grid-cols-3 md:gap-12">
        {[1, 2, 3].map((number, index) => (
          <StudyImage
            key={number}
            label={`Campaign post ${number}`}
            delay={index * 0.12}
            className="aspect-4/5"
          />
        ))}
      </div>
    </StudySection>

    <StudyResults
      id={sectionId(slug, "the-results")}
      text="Placeholder text. A short summary of what changed for Uncle John’s goes here."
      results={results}
    />
  </>
);

export default UncleJohns;

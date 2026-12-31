import { FC } from "react";
import LineByLine, { LineGroup, Lines } from "@/components/ui/LineByLine";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";

interface StudyOverviewProps {
  id: string;
  /** The study in one line. */
  title: string;
  text: string;
  facts: { name: string; value: string }[];
}

/** The first section of every case study. */
const StudyOverview: FC<StudyOverviewProps> = ({ id, title, text, facts }) => (
  <section id={id} className="scroll-mt-28 lg:scroll-mt-16">
    <ScrollHeadline text={title} className="type-statement max-w-220" />
    <Reveal>
      <p className="type-body mt-4 max-w-150 md:mt-14">{text}</p>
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
);

export default StudyOverview;

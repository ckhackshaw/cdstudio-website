import { FC } from "react";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import StudyImage from "./StudyImage";
import StudySection from "./StudySection";

interface StudyResultsProps {
  id: string;
  text: string;
  results: { name: string; value: string }[];
}

/**
 * The last section of every case study: numbers that count up, a quote and a
 * closing image. PLACEHOLDERS: the quote and the image.
 */
const StudyResults: FC<StudyResultsProps> = ({ id, text, results }) => (
  <StudySection id={id} title="The results" text={text}>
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
);

export default StudyResults;

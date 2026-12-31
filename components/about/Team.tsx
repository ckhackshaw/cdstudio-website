import LineByLine, { LineGroup, Lines } from "@/components/ui/LineByLine";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import { people } from "@/lib/about";
import PersonPhoto from "./PersonPhoto";

const Team = () => (
  <section className="page-width py-28 md:py-40">
    <ScrollHeadline
      text="Meet Courtney and Craig"
      className="type-statement"
    />
    <LineByLine>
      <ul className="mt-12 grid gap-12 md:mt-20 md:grid-cols-2">
        {people.map((person, index) => (
          <li key={person.name}>
            <Reveal delay={index * 0.12}>
              <PersonPhoto person={person} />
            </Reveal>
            <LineGroup>
              <h3 className="type-card mt-6">
                <Lines>{person.name}</Lines>
              </h3>
              <p className="type-accent-small mt-0.5">
                <Lines>{person.role}</Lines>
              </p>
              <p className="type-body mt-6">
                <Lines>{person.bio}</Lines>
              </p>
              <p className="type-body mt-6 text-accent">
                <Lines>{person.usuallyFound}</Lines>
              </p>
            </LineGroup>
          </li>
        ))}
      </ul>
    </LineByLine>
  </section>
);

export default Team;

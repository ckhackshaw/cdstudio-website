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
    <ul className="mt-12 grid gap-12 md:mt-20 md:grid-cols-2">
      {people.map((person, index) => (
        <li key={person.name}>
          <Reveal delay={index * 0.12}>
            <PersonPhoto person={person} />
            <h3 className="type-card mt-6">{person.name}</h3>
            <p className="type-accent-small mt-0.5">{person.role}</p>
            <p className="type-body mt-6">{person.bio}</p>
            <p className="type-body mt-6 text-accent">{person.usuallyFound}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);

export default Team;

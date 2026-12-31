import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ui/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import { getProject } from "@/lib/projects";

const gallery = [
  "the-gym-kitchen",
  "dough-bakehouse",
  "joy-of-carnival",
  "saint-francis-xavier",
].map(getProject);

const Gallery = () => (
  <section className="page-width py-28 md:py-40">
    <ScrollHeadline text="More of our work" className="type-statement">
      <p className="type-body mt-4 max-w-75 md:mt-6 md:max-w-110">
        A few more of the brands we’ve helped connect with the people they want
        to reach.
      </p>
    </ScrollHeadline>

    {/* The right-hand column sits lower than the left on larger screens. */}
    <ul className="mt-12 grid gap-12 md:mt-20 md:grid-cols-2">
      {gallery.map((project) => (
        <li key={project.slug} className="md:even:relative md:even:top-24">
          <Reveal>
            <ProjectCard
              project={project}
              revealTitle
              sizes="(width >= 71.5rem) 516px, (width >= 48rem) 45vw, 100vw"
            />
          </Reveal>
        </li>
      ))}
      <li>
        <Reveal>
          <Button href="/our-work">See all our work</Button>
        </Reveal>
      </li>
    </ul>
  </section>
);

export default Gallery;

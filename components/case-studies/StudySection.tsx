import { FC, ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";

interface StudySectionProps {
  id: string;
  title: string;
  text: string;
  children?: ReactNode;
}

const StudySection: FC<StudySectionProps> = ({ id, title, text, children }) => (
  <section id={id} className="scroll-mt-28 lg:scroll-mt-16">
    <ScrollHeadline text={title} className="type-statement" />
    <Reveal>
      <p className="type-body mt-4 max-w-150 md:mt-6">{text}</p>
    </Reveal>
    {children && (
      <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 md:gap-14">{children}</div>
    )}
  </section>
);

export default StudySection;

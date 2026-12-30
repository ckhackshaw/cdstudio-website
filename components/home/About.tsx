"use client";

import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { FC, useRef } from "react";
import Button from "@/components/ui/Button";
import GrowingGlow from "@/components/ui/GrowingGlow";
import Reveal from "@/components/ui/Reveal";

const LEAD =
  "From start-ups to global brands, we create work that drives engagement and builds".split(
    " ",
  );
const HIGHLIGHT = "meaningful connections".split(" ");
const TOTAL = LEAD.length + HIGHLIGHT.length;

const Word: FC<{
  progress: MotionValue<number>;
  index: number;
  children: string;
}> = ({ progress, index, children }) => {
  const from = index / (TOTAL + 2);
  const opacity = useTransform(
    progress,
    [from, from + 3 / (TOTAL + 2)],
    [0.12, 1],
  );
  return (
    <motion.span style={{ opacity }} className="motion-reduce:opacity-100!">
      {children}{" "}
    </motion.span>
  );
};

/** One statement that lights up word by word as it is scrolled through. */
const About = () => {
  const statement = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: statement,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section className="relative overflow-hidden pt-32 pb-40 md:flex md:min-h-225 md:items-center md:py-30">
      <GrowingGlow>
        <div className="glow absolute right-[-21.25rem] bottom-[-10rem] h-165 w-180 opacity-50 md:right-[-36.25rem] md:bottom-[-23.75rem] md:h-245 md:w-320" />
      </GrowingGlow>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-35 bg-linear-to-b from-transparent to-background md:h-50"
      />
      <div className="relative mx-auto flex w-full max-w-400 flex-col items-start gap-10 px-6 md:gap-14 md:px-8">
        <h2 ref={statement} className="type-statement">
          {LEAD.map((word, index) => (
            <Word key={index} progress={scrollYProgress} index={index}>
              {word}
            </Word>
          ))}
          <span className="text-accent">
            <Word progress={scrollYProgress} index={LEAD.length}>
              {HIGHLIGHT[0]}
            </Word>
            <span>
              <Word progress={scrollYProgress} index={LEAD.length + 1}>
                {`${HIGHLIGHT[1]}.`}
              </Word>
            </span>
          </span>
        </h2>
        <Reveal>
          <Button href="/about">About us</Button>
        </Reveal>
      </div>
    </section>
  );
};

export default About;

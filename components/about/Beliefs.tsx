"use client";

import { inView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import PageTitle from "@/components/ui/PageTitle";
import { beliefs } from "@/lib/about";
import { slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

/** Seconds between one line starting and the next. */
const LINE_GAP = 0.08;
const EASE = [0.25, 0.1, 0.25, 1] as const;

/**
 * The page title, then three columns that wait for its light to finish. Each
 * column slides in from the left line by line, heading first, and the next
 * column follows on from the last line.
 */
const Beliefs = () => {
  const [titleIsLit, setTitleIsLit] = useState(false);
  const calm = useCalmMotion();
  const columns = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (calm || !titleIsLit || !columns.current) return;
    let start = 0;
    return inView(
      columns.current.querySelectorAll("h2"),
      (heading) => {
        const now = performance.now() / 1000;
        start = Math.max(now, start + LINE_GAP);
        slideIn(heading, {
          from: "-20px 0",
          duration: 0.4,
          delay: start - now,
          ease: EASE,
        });

        // Words with the same top edge are on the same line, however the
        // text wraps, so they move together.
        let line: number | undefined;
        heading.parentElement
          ?.querySelectorAll<HTMLElement>("[data-word]")
          .forEach((word) => {
            if (word.offsetTop !== line) {
              line = word.offsetTop;
              start += LINE_GAP;
            }
            slideIn(word, {
              from: "-15px 0",
              duration: 0.35,
              delay: start - now,
              ease: EASE,
            });
          });
      },
      { margin: "0px 0px -8% 0px" },
    );
  }, [calm, titleIsLit]);

  return (
    <>
      <PageTitle
        text={"Two people.\nOne studio."}
        onLit={() => setTitleIsLit(true)}
      />
      <div
        ref={columns}
        className="mt-18 grid gap-10 md:mt-40 md:grid-cols-3 md:gap-12"
      >
        {beliefs.map(({ title, text }) => (
          <div key={title}>
            <h2 className="type-card opacity-0 motion-reduce:opacity-100">
              {title}
            </h2>
            <p className="type-body mt-3 md:mt-5">
              {text.split(" ").map((word, index) => (
                <span key={index}>
                  <span
                    data-word
                    className="inline-block opacity-0 motion-reduce:opacity-100"
                  >
                    {word}
                  </span>{" "}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Beliefs;

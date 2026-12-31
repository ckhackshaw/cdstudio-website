"use client";

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { CSSProperties, FC, useRef } from "react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Reveal from "@/components/ui/Reveal";
import ScrollHeadline from "@/components/ui/ScrollHeadline";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { useMedia } from "@/lib/useMedia";

interface PostWallProps {
  id: string;
  title: string;
  text: string;
  /** Two rows with the same number of posts. Up to eight in each works well. */
  rows: string[][];
}

// Shorter screens have no room for the heading and both rows at once.
const ROOMY =
  "(height >= 42rem), ((width < 64rem) and (height >= 32rem))";

/**
 * A section that holds still while the page scrolls. Its two rows of posts
 * cross in opposite directions, and the page moves on once both have reached
 * their last post. With reduced motion, or on a short screen, nothing is held
 * and each row scrolls sideways by hand.
 */
const PostWall: FC<PostWallProps> = ({ id, title, text, rows }) => {
  const track = useRef<HTMLElement>(null);
  const calm = useCalmMotion();
  const roomy = useMedia(ROOMY, true);
  const held = roomy && !calm;

  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  // The rows rest for a moment at each end.
  const forward = useTransform(scrollYProgress, [0.12, 0.88], [0, -1]);
  const backward = useTransform(scrollYProgress, [0.12, 0.88], [-1, 0]);
  const left = useMotionTemplate`translateX(calc(${forward} * var(--distance)))`;
  const right = useMotionTemplate`translateX(calc(${backward} * var(--distance)))`;

  return (
    <div className="@container">
      <section
        id={id}
        ref={track}
        style={{ "--count": rows[0].length } as CSSProperties}
        className={`[--gap:1rem] [--post:clamp(7rem,(100svh-19rem)/2,13rem)] md:[--gap:1.5rem] md:[--post:clamp(7rem,(100svh-18.5rem)/2,20rem)] ${
          held
            ? // How far a row has to move, then a hold that is long enough for it.
              "h-[calc(100svh+1.3*max(var(--distance),75svh))] scroll-mt-14 [--distance:max(0px,var(--count)*(var(--post)+var(--gap))-var(--gap)-100cqw)] lg:scroll-mt-0"
            : "scroll-mt-28 lg:scroll-mt-16"
        }`}
      >
        <div
          className={
            held
              ? "sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col justify-center lg:top-0 lg:h-svh"
              : undefined
          }
        >
          <ScrollHeadline
            text={title}
            className="type-statement"
            track={track}
          />
          <Reveal>
            <p className="type-body mt-4 max-w-150 md:mt-6">{text}</p>
          </Reveal>
          <Reveal className="mt-10 md:mt-14">
            <div className="grid grid-cols-1 gap-(--gap) overflow-hidden rounded-xl">
              {rows.map((posts, row) => (
                <div
                  key={posts[0]}
                  role={held ? undefined : "group"}
                  aria-label={held ? undefined : `Posts, row ${row + 1}`}
                  tabIndex={held ? undefined : 0}
                  className={
                    held
                      ? undefined
                      : "overflow-x-auto rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
                  }
                >
                  <motion.ul
                    style={{
                      transform: held ? (row % 2 ? right : left) : "none",
                    }}
                    className="flex w-max gap-(--gap)"
                  >
                    {posts.map((label) => (
                      <li key={label} className="w-(--post)">
                        <ImagePlaceholder
                          label={label}
                          className="aspect-square"
                        />
                      </li>
                    ))}
                  </motion.ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default PostWall;

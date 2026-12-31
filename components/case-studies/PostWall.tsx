"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { FC, useRef } from "react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

/** Two rows of square posts that drift in opposite ways as the page scrolls. */
const PostWall: FC<{ rows: string[][] }> = ({ rows }) => {
  const wall = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wall,
    offset: ["start end", "end start"],
  });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);

  return (
    <div ref={wall} className="grid grid-cols-1 gap-4 overflow-hidden rounded-xl md:gap-6">
      {rows.map((posts, row) => (
        <motion.ul
          key={posts[0]}
          style={{ x: row % 2 ? right : left }}
          className="flex w-max gap-4 motion-reduce:transform-none! md:gap-6"
        >
          {posts.map((label) => (
            <li key={label} className="w-46 md:w-80">
              <ImagePlaceholder label={label} className="aspect-square" />
            </li>
          ))}
        </motion.ul>
      ))}
    </div>
  );
};

export default PostWall;

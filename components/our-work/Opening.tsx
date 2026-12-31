"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import PageIntro from "@/components/ui/PageIntro";
import Featured from "./Featured";

/**
 * The title and the featured panels. The panels wait for the title's light,
 * unless the visitor scrolls first.
 */
const Opening = () => {
  const [ready, setReady] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (distance) => {
    if (distance > 0) setReady(true);
  });

  return (
    <>
      <PageIntro
        title="Our work"
        text="Brands, websites, apps and campaigns, made with the businesses behind them."
        onLit={() => setReady(true)}
      />
      <Featured ready={ready} />
    </>
  );
};

export default Opening;

"use client";

import { useState } from "react";
import LineByLine, { LineGroup, Lines } from "@/components/ui/LineByLine";
import PageTitle from "@/components/ui/PageTitle";
import { beliefs } from "@/lib/about";

/** The page title, then three columns that wait for its light to finish. */
const Beliefs = () => {
  const [titleIsLit, setTitleIsLit] = useState(false);

  return (
    <>
      <PageTitle
        text={"Two people.\nOne studio."}
        onLit={() => setTitleIsLit(true)}
      />
      <LineByLine
        ready={titleIsLit}
        className="mt-18 grid gap-10 md:mt-40 md:grid-cols-3 md:gap-12"
      >
        {beliefs.map(({ title, text }) => (
          <LineGroup key={title}>
            <h2 className="type-card">
              <Lines>{title}</Lines>
            </h2>
            <p className="type-body mt-3 md:mt-5">
              <Lines>{text}</Lines>
            </p>
          </LineGroup>
        ))}
      </LineByLine>
    </>
  );
};

export default Beliefs;

import { FC } from "react";
import { steps } from "@/lib/projectForm";

/** One line with four names on large screens, four short lines on phones. */
const Progress: FC<{ step: number }> = ({ step }) => (
  <div>
    <ol className="grid grid-cols-4 gap-2 md:gap-0">
      {steps.map(({ name }, index) => (
        <li
          key={name}
          aria-current={index === step ? "step" : undefined}
          className="relative pt-0.5 md:pt-4.5"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-0.5 bg-foreground/20"
          />
          <span
            aria-hidden
            className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-accent transition-transform duration-500 ${
              index <= step ? "" : "scale-x-0"
            }`}
          />
          <span
            className={`type-label block pr-4 transition-opacity max-md:sr-only ${
              index === step ? "" : "opacity-60"
            }`}
          >
            {index + 1} {name}
          </span>
        </li>
      ))}
    </ol>
    <p aria-hidden className="type-label mt-3 md:hidden">
      Step {step + 1} of {steps.length}
    </p>
  </div>
);

export default Progress;

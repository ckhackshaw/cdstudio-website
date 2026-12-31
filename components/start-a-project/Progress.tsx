import { FC } from "react";
import { steps } from "@/lib/projectForm";

interface ProgressProps {
  step: number;
  /** Set to false to hold it back, such as until the title is lit. */
  ready: boolean;
  /** Goes back to a finished step. Leave out while that is not allowed. */
  onChoose?: (step: number) => void;
}

/**
 * One line with four names on large screens, four short lines on phones. The
 * line draws across as the page opens. Finished steps can be gone back to.
 */
const Progress: FC<ProgressProps> = ({ step, ready, onChoose }) => (
  <div>
    <ol className="grid grid-cols-4 gap-2 md:gap-0">
      {steps.map(({ name }, index) => {
        const label = (
          <span className="block pr-4 max-md:sr-only">
            {index + 1} {name}
          </span>
        );
        return (
          <li
            key={name}
            aria-current={index === step ? "step" : undefined}
            className="relative pt-0.5 md:pt-4.5"
          >
            <span
              aria-hidden
              style={{ transitionDelay: `${index * 0.17}s` }}
              className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-foreground/20 transition-transform duration-170 ease-linear motion-reduce:transition-none ${
                ready ? "" : "scale-x-0"
              }`}
            />
            <span
              aria-hidden
              className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-accent transition-transform duration-500 motion-reduce:transition-none ${
                index === 0 ? "delay-300" : ""
              } ${ready && index <= step ? "" : "scale-x-0"}`}
            />
            <div
              style={{ transitionDelay: `${0.1 + index * 0.12}s` }}
              className={`transition-[opacity,translate] duration-600 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
                ready ? "" : "-translate-x-6 opacity-0"
              }`}
            >
              {index < step && onChoose ? (
                <button
                  type="button"
                  aria-label={`Back to step ${index + 1}: ${name}`}
                  onClick={() => onChoose(index)}
                  // The area above and below it is there for fingers.
                  className="focus-ring type-label relative block w-full cursor-pointer rounded-sm text-left opacity-60 transition-opacity before:absolute before:inset-x-0 before:-inset-y-4 hover:opacity-100 focus-visible:opacity-100 max-md:h-3"
                >
                  {label}
                </button>
              ) : (
                <div
                  className={`type-label transition-opacity max-md:h-3 ${
                    index === step ? "" : "opacity-60"
                  }`}
                >
                  {label}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
    <p
      aria-hidden
      className={`type-label transition-opacity duration-600 md:hidden ${
        ready ? "" : "opacity-0"
      }`}
    >
      Step {step + 1} of {steps.length}
    </p>
  </div>
);

export default Progress;

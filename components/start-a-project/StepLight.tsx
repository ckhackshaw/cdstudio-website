import { FC } from "react";

/** Where the light sits, how large it is and how bright, step by step. */
const stages = [
  { translate: "0 0", scale: 1, opacity: 0.35 },
  { translate: "-3% 7%", scale: 1.25, opacity: 0.45 },
  { translate: "-6% 15%", scale: 1.5, opacity: 0.55 },
  { translate: "-9% 24%", scale: 1.8, opacity: 0.65 },
];
const full = { translate: "-30% 28%", scale: 2.3, opacity: 1 };

/** The page's light. It grows with every step and fills the page once sent. */
const StepLight: FC<{ step: number; sent: boolean }> = ({ step, sent }) => (
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >
    <div
      style={sent ? full : stages[step]}
      className="absolute top-[-13.75rem] left-2.5 size-180 transition-[translate,scale,opacity] duration-1600 ease-[cubic-bezier(0.3,0,0.2,1)] motion-reduce:transition-none md:top-[-18.75rem] md:right-[-25rem] md:left-auto md:h-225 md:w-275"
    >
      <div className="glow glow-on size-full" />
    </div>
    <div className="absolute inset-x-0 bottom-0 h-60 bg-linear-to-b from-transparent to-background md:h-110" />
  </div>
);

export default StepLight;

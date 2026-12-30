import { ButtonHTMLAttributes, FC } from "react";

const paths = {
  previous: "M15 5L8 12L15 19",
  next: "M9 5L16 12L9 19",
  close: "M6 6L18 18M18 6L6 18",
};

interface RoundButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: keyof typeof paths;
  "aria-label": string;
}

const RoundButton: FC<RoundButtonProps> = ({ icon, className = "", ...rest }) => (
  <button
    type="button"
    className={`grid size-11 cursor-pointer place-items-center rounded-full bg-background/80 text-foreground transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:size-14 ${className}`}
    {...rest}
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="size-5 md:size-6"
    >
      <path d={paths[icon]} />
    </svg>
  </button>
);

export default RoundButton;

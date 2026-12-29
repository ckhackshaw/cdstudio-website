import { FC } from "react";

/** PLACEHOLDER: a labelled blank, to be replaced with a real image. */
const ImagePlaceholder: FC<{ label: string; className?: string }> = ({
  label,
  className = "",
}) => (
  <div
    className={`grid place-items-center rounded-xl bg-foreground/12 ${className}`}
  >
    <p className="type-label px-4 text-center">{label}</p>
  </div>
);

export default ImagePlaceholder;

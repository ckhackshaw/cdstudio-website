import { FC } from "react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Uncover from "@/components/ui/Uncover";

interface StudyImageProps {
  label: string;
  className: string;
  /** In seconds, so images side by side arrive one after the other. */
  delay?: number;
}

/** PLACEHOLDER: a labelled blank that uncovers as it is scrolled to. */
const StudyImage: FC<StudyImageProps> = ({ label, className, delay }) => (
  <Uncover delay={delay} className={`rounded-xl ${className}`}>
    <ImagePlaceholder label={label} className="h-full" />
  </Uncover>
);

export default StudyImage;

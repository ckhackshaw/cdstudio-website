import { useMedia } from "./useMedia";

/** True when the visitor has asked their device for reduced motion. */
export const useCalmMotion = () => useMedia("(prefers-reduced-motion: reduce)");

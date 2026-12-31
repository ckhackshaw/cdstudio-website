interface SlideInOptions {
  /** Where it starts, as a CSS translate value such as "-20px 0". */
  from: string;
  /** In seconds. */
  duration: number;
  delay: number;
  ease: readonly [number, number, number, number];
}

/**
 * Fades and slides an item that starts at zero opacity into place. This uses
 * the browser's own animations because Motion's animate() lets the item blink
 * for one frame as it hands back to the stylesheet.
 */
export const slideIn = (
  item: Element,
  { from, duration, delay, ease }: SlideInOptions,
) => {
  item.animate(
    [
      { opacity: 0, translate: from },
      { opacity: 1, translate: "0 0" },
    ],
    {
      duration: duration * 1000,
      delay: delay * 1000,
      easing: `cubic-bezier(${ease.join()})`,
      fill: "backwards",
    },
  );
  // What shows once the animation is over.
  (item as HTMLElement).style.opacity = "1";
};

type Ease = readonly [number, number, number, number];

interface Timing {
  /** In seconds. */
  duration: number;
  delay: number;
  ease: Ease;
}

interface PlayOptions extends Timing {
  from: Record<string, string>;
  to: Record<string, string>;
}

interface SlideInOptions extends Timing {
  /** Where it starts, as a CSS translate value such as "-20px 0". */
  from: string;
}

/**
 * Moves an item from one set of styles to another and leaves it there. This
 * uses the browser's own animations because Motion's animate() lets the item
 * blink for one frame as it hands back to the stylesheet.
 */
export const play = (
  item: HTMLElement,
  { from, to, duration, delay, ease }: PlayOptions,
) => {
  item.animate([from, to], {
    duration: duration * 1000,
    delay: delay * 1000,
    easing: `cubic-bezier(${ease.join()})`,
    fill: "backwards",
  });
  // What shows once the animation is over.
  Object.assign(item.style, to);
};

/** Fades and slides an item that starts at zero opacity into place. */
export const slideIn = (
  item: Element,
  { from, ...timing }: SlideInOptions,
) => {
  play(item as HTMLElement, {
    from: { opacity: "0", translate: from },
    to: { opacity: "1", translate: "0 0" },
    ...timing,
  });
};

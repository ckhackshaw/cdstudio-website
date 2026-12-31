import { RefObject, useEffect, useRef } from "react";

/** The bar's height and the size of the title in it, in pixels. */
const BAR = { phone: { height: 64, title: 24 }, wide: { height: 88, title: 32 } };

/** How far the visitor scrolls while the title shrinks, in pixels. */
const DISTANCE = 260;

/**
 * Turns the title row of a project window into its top bar as it scrolls. The
 * row sticks to the top, and these are set on the window for its parts to use:
 *
 * --dock         0 at full size, 1 once it is the bar
 * --dock-shrink  how much smaller the title gets, such as 0.6
 * --dock-y       how far its parts move to sit in the middle of the bar
 */
export const useDockingTitle = (
  frame: RefObject<HTMLElement | null>,
  scroller: RefObject<HTMLElement | null>,
) => {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const [box, view, bar] = [frame.current, scroller.current, row.current];
    const title = bar?.querySelector("h2");
    const above = bar?.previousElementSibling as HTMLElement | null;
    if (!box || !view || !bar || !title || !above) return;

    let docksAt = 0;

    const scroll = () => {
      const start = Math.max(0, docksAt - DISTANCE);
      const amount = (view.scrollTop - start) / (docksAt - start || 1);
      const dock = Math.min(1, Math.max(0, amount));
      box.style.setProperty("--dock", dock.toFixed(4));
    };

    const measure = () => {
      const wide = window.matchMedia("(width >= 48rem)").matches;
      const { height, title: size } = wide ? BAR.wide : BAR.phone;
      const fullSize = parseFloat(getComputedStyle(title).fontSize);
      // Only the bottom of the row, as tall as the bar, stays on screen.
      bar.style.top = `${height - bar.offsetHeight}px`;
      docksAt = above.offsetHeight + bar.offsetHeight - height;
      box.style.setProperty("--dock-shrink", `${1 - size / fullSize}`);
      box.style.setProperty(
        "--dock-y",
        `${(title.offsetHeight - height) / 2}px`,
      );
      scroll();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(view);
    observer.observe(bar);
    view.addEventListener("scroll", scroll, { passive: true });
    return () => {
      observer.disconnect();
      view.removeEventListener("scroll", scroll);
    };
  }, [frame, scroller]);

  return row;
};

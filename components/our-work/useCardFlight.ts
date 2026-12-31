import { animate, usePresence } from "motion/react";
import { useLayoutEffect, useRef } from "react";
import { play, slideIn } from "@/lib/slideIn";
import { useCalmMotion } from "@/lib/useCalmMotion";

/** In seconds. */
export const FLIGHT = { open: 0.6, close: 0.45 };
const EASE = [0.45, 0, 0.15, 1] as const;

const between = (start: number, end: number, progress: number) =>
  start + (end - start) * progress;

const part = (panel: HTMLElement, name: string) =>
  panel.querySelector<HTMLElement>(`[data-flight="${name}"]`);

const findParts = (panel: HTMLElement) => {
  const surface = part(panel, "surface");
  const photo = part(panel, "photo");
  const content = part(panel, "content");
  const slides = part(panel, "slides");
  const title = part(panel, "title");
  const bar = part(panel, "bar");
  const barSurface = part(panel, "bar-surface");
  const page = bar?.parentElement;
  if (!surface || !photo || !content || !slides || !title) return null;
  if (!bar || !barSurface || !page) return null;
  return { surface, photo, content, slides, title, bar, barSurface, page };
};

const findCard = (slug: string) => {
  const photo = document.querySelector<HTMLElement>(
    `main [data-project="${slug}"]`,
  );
  const link = photo?.closest<HTMLElement>("a");
  const title = link?.querySelector<HTMLElement>("h3");
  const work = link?.querySelector<HTMLElement>("p");
  return photo && link && title && work ? { photo, link, title, work } : null;
};

type Parts = NonNullable<ReturnType<typeof findParts>>;
type Card = NonNullable<ReturnType<typeof findCard>>;

const radius = (element: HTMLElement) =>
  parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;

const fontSize = (element: HTMLElement) =>
  parseFloat(getComputedStyle(element).fontSize);

/** Everything that scrolls in the window, apart from the title bar. */
const scrollingParts = ({ page, bar }: Parts) =>
  ([...page.children] as HTMLElement[]).filter((element) => element !== bar);

/** Hands the window back to its stylesheet. */
const land = (panel: HTMLElement, parts: Parts) => {
  const { surface, photo, content, title, barSurface, page } = parts;
  [panel, surface, photo, content, title, barSurface, page].forEach((element) =>
    element.removeAttribute("style"),
  );
  scrollingParts(parts).forEach((element) => {
    element.style.opacity = "";
  });
};

/** True while the window shows exactly what the card does: its first photo. */
const showsCardPhoto = ({ page, slides }: Parts) =>
  page.scrollTop < 1 && (slides.querySelector("ul")?.scrollLeft ?? 0) < 1;

const showCard = (card: Card | null) => {
  if (!card) return;
  [card.photo, card.title, card.work].forEach((element) => {
    element.style.opacity = "";
  });
};

/** Goes from 0 to 1 while progress goes from start to end. */
const ramp = (progress: number, start: number, end: number) =>
  Math.min(1, Math.max(0, (progress - start) / (end - start)));

/**
 * Measures the card and the finished window, and returns a function that draws
 * any moment between them: 0 is the card in the grid, 1 is the open window.
 *
 * With blend, the window shrinks as the visitor left it, however far down they
 * had scrolled, and the card's photo fades in over it.
 */
const plotFlight = (
  panel: HTMLElement,
  parts: Parts,
  card: Card,
  blend: boolean,
) => {
  const { surface, photo, content, slides, title, barSurface, page } = parts;
  land(panel, parts);
  const from = card.link.getBoundingClientRect();
  const to = panel.getBoundingClientRect();
  const fromTitle = card.title.getBoundingClientRect();
  const toTitle = title.getBoundingClientRect();
  const fromPhoto = card.photo.offsetHeight;
  const toPhoto = slides.offsetHeight;
  const fromRadius = radius(card.photo);
  const toRadius = radius(panel);
  const fromFont = fontSize(card.title);
  // Once docked in the top bar, the title is already smaller than its font.
  const docked = toTitle.width / title.offsetWidth;
  const toFont = fontSize(title) * docked;
  // Where the title sits, measured from the window's own corner.
  const titleLeft = toTitle.left - to.left;
  const titleTop = toTitle.top - to.top;
  const scrolling = scrollingParts(parts);

  card.photo.style.opacity = "0";
  card.title.style.opacity = "0";
  // Otherwise the travelling photo stands in for the slideshow.
  if (!blend) slides.style.opacity = "0";

  return (progress: number) => {
    const at = (start: number, end: number) => between(start, end, progress);
    const width = at(from.width, to.width);
    const height = at(from.height, to.height);
    // The content keeps its final size, so the text never rewraps on the way.
    // When blending, it is then scaled down to fit the shrinking window.
    const scale = blend ? width / to.width : 1;
    const corner = at(fromRadius, 0) / scale;

    Object.assign(panel.style, {
      position: "absolute",
      margin: "0",
      left: `${at(from.left, to.left)}px`,
      top: `${at(from.top, to.top)}px`,
      width: `${width}px`,
      height: `${height}px`,
      borderRadius: `${at(fromRadius, toRadius)}px`,
    });
    Object.assign(content.style, {
      width: `${to.width}px`,
      height: `${blend ? height / scale : to.height}px`,
      transformOrigin: "0 0",
      transform: blend ? `scale(${scale})` : "",
    });
    Object.assign(photo.style, {
      display: "block",
      width: `${width / scale}px`,
      height: `${at(fromPhoto, toPhoto) / scale}px`,
      borderRadius: `0 0 ${corner}px ${corner}px`,
    });

    const left = at(fromTitle.left - from.left, titleLeft);
    const top = at(fromTitle.top - from.top, titleTop);
    const x = (left / scale - titleLeft) / docked;
    const y = (top / scale - titleTop) / docked;
    const size = at(fromFont, toFont) / (toFont * scale);
    Object.assign(title.style, {
      transformOrigin: "0 0",
      transform: `translate(${x}px, ${y}px) scale(${size})`,
    });

    surface.style.opacity = `${ramp(progress, 0, 0.4)}`;
    card.work.style.opacity = `${1 - ramp(progress, 0, 0.2)}`;

    if (blend) {
      // The card is taller for its width than the window, so the page grows to
      // reach the bottom of it. The padding keeps the scroll position the same.
      page.style.paddingBottom = `${Math.max(0, height / scale - to.height)}px`;
      photo.style.opacity = `${1 - ramp(progress, 0.35, 0.95)}`;
      // Under the title, which crosses the photo to reach its place below it.
      photo.style.zIndex = "5";
      barSurface.style.opacity = `${ramp(progress, 0.5, 1)}`;
      scrolling.forEach((element) => {
        element.style.opacity = `${ramp(progress, 0.15, 0.6)}`;
      });
    }
  };
};

/** The rest of the window's content, which has no place on the card. */
const arrivals = (panel: HTMLElement) => [
  ...panel.querySelectorAll<HTMLElement>("[data-arrive]"),
];

const bringIn = (panel: HTMLElement) => {
  arrivals(panel).forEach((item, index) => {
    const timing = {
      duration: 0.5,
      delay: FLIGHT.open * 0.6 + index * 0.05,
      ease: [0.2, 0.7, 0.2, 1] as const,
    };
    const side = item.dataset.arrive;
    if (side === "still") {
      play(item, { from: { opacity: "0" }, to: { opacity: "1" }, ...timing });
    } else {
      slideIn(item, {
        from: side === "left" ? "-40px 0" : "40px 0",
        ...timing,
      });
    }
  });
};

/** When blending, what scrolls stays until the card's photo has covered it. */
const takeOut = (panel: HTMLElement, { page, bar }: Parts, blend: boolean) => {
  const leaving = arrivals(panel).filter(
    (item) => !blend || bar.contains(item) || !page.contains(item),
  );
  leaving.forEach((item) => {
    const { opacity } = getComputedStyle(item);
    item.getAnimations().forEach((animation) => animation.cancel());
    item.style.opacity = "0";
    item.animate([{ opacity }, { opacity: 0 }], { duration: 200 });
  });
};

/**
 * Moves a project's card out of the grid to become its window, and back again
 * on closing. Without a card to leave from, such as when the page is opened at
 * the project's own address, the window rises and fades in instead.
 */
export const useCardFlight = (slug: string, fromCard: boolean) => {
  const panel = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [isOpen, remove] = usePresence();
  const calm = useCalmMotion();

  useLayoutEffect(() => {
    const element = panel.current;
    const parts = element && findParts(element);
    if (!element || !parts) return;

    const card = fromCard && !calm ? findCard(slug) : null;
    const blend = !isOpen && !showsCardPhoto(parts);
    const draw = card
      ? plotFlight(element, parts, card, blend)
      : (amount: number) => {
          element.style.opacity = `${amount}`;
          element.style.translate = calm ? "" : `0 ${(1 - amount) * 80}px`;
        };
    draw(progress.current);
    if (card && isOpen) bringIn(element);
    if (card && !isOpen) takeOut(element, parts, blend);

    const flight = animate(progress.current, isOpen ? 1 : 0, {
      duration: isOpen ? FLIGHT.open : FLIGHT.close,
      ease: EASE,
      onUpdate: (amount) => {
        progress.current = amount;
        draw(amount);
      },
      onComplete: () => {
        if (isOpen) land(element, parts);
        else remove?.();
      },
    });
    return () => {
      flight.stop();
      showCard(card);
    };
  }, [calm, fromCard, isOpen, remove, slug]);

  return panel;
};

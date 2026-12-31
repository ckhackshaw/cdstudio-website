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
  if (!surface || !photo || !content || !slides || !title) return null;
  return { surface, photo, content, slides, title };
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

/** Hands the window back to its stylesheet. */
const land = (panel: HTMLElement, parts: Parts) => {
  [panel, ...Object.values(parts)].forEach((element) =>
    element.removeAttribute("style"),
  );
};

const showCard = (card: Card | null) => {
  if (!card) return;
  [card.photo, card.title, card.work].forEach((element) => {
    element.style.opacity = "";
  });
};

/**
 * Measures the card and the finished window, and returns a function that draws
 * any moment between them: 0 is the card in the grid, 1 is the open window.
 */
const plotFlight = (panel: HTMLElement, parts: Parts, card: Card) => {
  const { surface, photo, content, slides, title } = parts;
  land(panel, parts);
  const from = card.link.getBoundingClientRect();
  const to = panel.getBoundingClientRect();
  const fromTitle = card.title.getBoundingClientRect();
  const toTitle = title.getBoundingClientRect();
  const fromPhoto = card.photo.offsetHeight;
  const toPhoto = slides.offsetHeight;
  const fromRadius = radius(card.photo);
  const toRadius = radius(panel);
  // Once docked in the top bar, the title is already smaller than its font.
  const docked = toTitle.width / title.offsetWidth;
  const titleScale = fontSize(card.title) / (fontSize(title) * docked);
  // How far the title has to go, measured from the window's own corner.
  const titleX = (fromTitle.left - from.left - (toTitle.left - to.left)) / docked;
  const titleY = (fromTitle.top - from.top - (toTitle.top - to.top)) / docked;

  card.photo.style.opacity = "0";
  card.title.style.opacity = "0";
  // The travelling photo stands in for the slideshow until it lands.
  slides.style.opacity = "0";

  return (progress: number) => {
    const at = (start: number, end: number) => between(start, end, progress);
    Object.assign(panel.style, {
      position: "absolute",
      margin: "0",
      left: `${at(from.left, to.left)}px`,
      top: `${at(from.top, to.top)}px`,
      width: `${at(from.width, to.width)}px`,
      height: `${at(from.height, to.height)}px`,
      borderRadius: `${at(fromRadius, toRadius)}px`,
    });
    // Kept at its final size, so the text never rewraps on the way.
    Object.assign(content.style, {
      width: `${to.width}px`,
      height: `${to.height}px`,
    });
    Object.assign(photo.style, {
      display: "block",
      height: `${at(fromPhoto, toPhoto)}px`,
      borderRadius: `0 0 ${at(fromRadius, 0)}px ${at(fromRadius, 0)}px`,
    });
    Object.assign(title.style, {
      transformOrigin: "0 0",
      transform: `translate(${at(titleX, 0)}px, ${at(titleY, 0)}px) scale(${at(titleScale, 1)})`,
    });
    surface.style.opacity = `${Math.min(1, progress * 2.5)}`;
    card.work.style.opacity = `${Math.max(0, 1 - progress * 5)}`;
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

const takeOut = (panel: HTMLElement) => {
  arrivals(panel).forEach((item) => {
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
    const draw = card
      ? plotFlight(element, parts, card)
      : (amount: number) => {
          element.style.opacity = `${amount}`;
          element.style.translate = calm ? "" : `0 ${(1 - amount) * 80}px`;
        };
    draw(progress.current);
    if (card && isOpen) bringIn(element);
    if (card && !isOpen) takeOut(element);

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

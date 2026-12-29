"use client";

import { useEffect } from "react";

const STORAGE_KEY = "cdstudio-palette";

const palettes = [
  { id: "blue", label: "Electric blue", accent: "#8fb0ff", glow: "#2450e8" },
  { id: "coral", label: "Hot coral", accent: "#ff7a5c", glow: "#d3301a" },
  { id: "lime", label: "Acid lime", accent: "#d2f84a", glow: "#6f9412" },
  { id: "magenta", label: "Magenta", accent: "#ff8ad0", glow: "#c01f85" },
];

const apply = (id: string) => {
  document.documentElement.dataset.palette = id;
};

/**
 * Preview only: lets the four palettes be compared on the built site. Never
 * shown on the live site (see next.config.ts). Once a palette is chosen,
 * delete this file, its use in app/layout.tsx and the unused palettes in
 * app/globals.css.
 */
const PaletteSwitcher = () => {
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && palettes.some(({ id }) => id === saved)) apply(saved);
  }, []);

  return (
    <div
      role="group"
      aria-label="Colour palette (preview only)"
      className="fixed top-1/2 right-1.5 z-50 flex -translate-y-1/2 flex-col gap-1 rounded-full border border-foreground/20 bg-background/80 p-1.5 backdrop-blur"
    >
      {palettes.map(({ id, label, accent, glow }) => (
        <button
          key={id}
          type="button"
          title={label}
          aria-label={label}
          onClick={() => {
            apply(id);
            localStorage.setItem(STORAGE_KEY, id);
          }}
          style={{
            background: `linear-gradient(135deg, ${accent} 50%, ${glow} 50%)`,
          }}
          className="size-7 cursor-pointer rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-foreground"
        />
      ))}
    </div>
  );
};

export default PaletteSwitcher;

"use client";

import Image from "next/image";
import { FC, useState } from "react";
import type { Person } from "@/lib/about";

const Photo: FC<{ src?: string; label: string }> = ({ src, label }) =>
  src ? (
    <Image
      src={src}
      alt=""
      fill
      sizes="(width >= 71.5rem) 516px, (width >= 48rem) 45vw, 100vw"
      className="object-cover"
    />
  ) : (
    <span className="type-label absolute inset-0 grid place-items-center bg-background">
      <span className="absolute inset-0 bg-foreground/12" />
      <span className="relative">{label}</span>
    </span>
  );

/** Swaps to a more relaxed photo on hover, or with a tap on touch screens. */
const PersonPhoto: FC<{ person: Person }> = ({ person }) => {
  const [relaxed, setRelaxed] = useState(false);

  return (
    <button
      type="button"
      aria-label={`${person.name}. Show a more relaxed photo`}
      aria-pressed={relaxed}
      onClick={() => setRelaxed((value) => !value)}
      className="group focus-ring relative block aspect-516/640 w-full cursor-pointer overflow-hidden rounded-2xl"
    >
      <Photo src={person.photo} label="Photo" />
      <span
        className={`absolute inset-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100 ${
          relaxed ? "opacity-100" : "opacity-0"
        }`}
      >
        <Photo src={person.relaxedPhoto} label="Relaxed photo" />
      </span>
    </button>
  );
};

export default PersonPhoto;

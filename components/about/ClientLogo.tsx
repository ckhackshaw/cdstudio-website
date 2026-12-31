"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import { FC, useRef } from "react";
import type { Client } from "@/lib/about";

const SIZE = { width: 180, height: 81 };

/**
 * Light grey until hovered, then full colour and gently afloat. Touch screens have no hover, so
 * each row does the same as it passes the middle of the screen.
 */
const ClientLogo: FC<{ client: Client }> = ({ client }) => {
  const box = useRef<HTMLDivElement>(null);
  const centred = useInView(box, { margin: "-42% 0px -42% 0px" });

  return (
    <div
      ref={box}
      data-centred={centred}
      className="group flex h-20.5 items-center md:h-30"
    >
      <div className="buoy relative w-30.5 md:w-45">
        <Image
          {...SIZE}
          src={client.light}
          alt={client.name}
          className="h-auto w-full transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-0 [@media(hover:none)]:group-data-[centred=true]:opacity-0"
        />
        <Image
          {...SIZE}
          src={client.colour}
          alt=""
          className="absolute inset-0 h-auto w-full opacity-0 transition-opacity duration-500 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:group-data-[centred=true]:opacity-100"
        />
      </div>
    </div>
  );
};

export default ClientLogo;

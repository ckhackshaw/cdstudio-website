"use client";

import {
  animate,
  AnimationPlaybackControls,
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { FC, PointerEvent, useEffect, useRef } from "react";
import LitHeadline from "@/components/ui/LitHeadline";
import { useCalmMotion } from "@/lib/useCalmMotion";

/** Where the light settles, in percent, and how large it has grown, in vmax. */
const REST = { x: 33, y: 35, radius: 50 };
// The outer columns and rows start off screen. They fill the corners the tilt
// would leave empty, on any screen and while scrolling.
const COLUMNS = [-1, 0, 1, 2, 3, 4, 5];
const ROWS = [-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const wallImages = [
  "/ofc.png",
  "/tgk.png",
  "/joc.png",
  "/ujb.png",
  "/dbh.png",
  "/sfx.png",
];

const WallColumn: FC<{
  index: number;
  progress: MotionValue<number>;
  calm: boolean;
}> = ({ index, progress, calm }) => {
  const direction = index % 2 ? 1 : -1;
  const y = useTransform(progress, [0, 1], [0, calm ? 0 : direction * 160]);

  return (
    <motion.div
      style={{ y }}
      className={`flex flex-col gap-4 md:gap-6 ${
        index % 2 ? "" : "mt-28"
      } ${index > 3 ? "hidden md:flex" : ""}`}
    >
      {ROWS.map((row) => (
        <Image
          key={row}
          src={wallImages[(index * 2 + row + (index > 2 ? 1 : 0) + 6) % 6]}
          alt=""
          width={391}
          height={330}
          sizes="(width >= 48rem) 24vw, 39vw"
          loading="eager"
          className="w-full rounded-lg md:rounded-2xl"
        />
      ))}
    </motion.div>
  );
};

/** A wall of our work in the dark, revealed by a light that crosses it. */
const Hero = () => {
  const calm = useCalmMotion();
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress: progress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });

  const lightX = useMotionValue(-12);
  const lightY = useMotionValue(72);
  const radius = useMotionValue(0);
  const wipe = useMotionValue(-26);
  const ready = useRef(false);
  const drift = useRef<AnimationPlaybackControls[]>([]);

  // Everything outside the light stays almost black.
  const darkness = useMotionTemplate`radial-gradient(circle ${radius}vmax at ${lightX}% ${lightY}%, color-mix(in srgb, var(--accent) 12%, transparent) 0%, color-mix(in srgb, var(--background) 10%, transparent) 35%, color-mix(in srgb, var(--background) 72%, transparent) 70%, color-mix(in srgb, var(--background) 96%, transparent) 100%)`;
  const headlineY = useTransform(progress, [0, 1], [0, calm ? 0 : -160]);

  useEffect(() => {
    if (calm) {
      lightX.set(REST.x);
      lightY.set(REST.y);
      radius.set(REST.radius);
      wipe.set(100);
      return;
    }

    const sweep = { duration: 3.4, delay: 0.4, times: [0, 0.62, 1] };
    const ease = [0.45, 0, 0.2, 1] as const;
    const intro = [
      animate(lightX, [-12, 104, REST.x], { ...sweep, ease }),
      animate(lightY, [72, 58, REST.y], { ...sweep, ease }),
      // Small while it crosses the wall, then it opens up as it settles.
      animate(radius, [16, 24, REST.radius], { ...sweep, ease }),
      animate(wipe, [-26, 100], { duration: 2.1, delay: 0.4, ease }),
    ];

    let cancelled = false;
    Promise.all(intro).then(() => {
      if (cancelled) return;
      ready.current = true;
      // No cursor on touch screens, so the light wanders by itself.
      if (window.matchMedia("(hover: none)").matches) {
        const loop = {
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        } as const;
        drift.current = [
          animate(lightX, [REST.x, 78, REST.x], loop),
          animate(lightY, [REST.y, 40, REST.y], loop),
        ];
      }
    });

    return () => {
      cancelled = true;
      ready.current = false;
      intro.forEach((control) => control.stop());
      drift.current.forEach((control) => control.stop());
      drift.current = [];
    };
  }, [calm, lightX, lightY, radius, wipe]);

  // Stop repainting the light once the hero has scrolled away.
  useMotionValueEvent(progress, "change", (value) => {
    drift.current.forEach((control) =>
      value > 0.9 ? control.pause() : control.play(),
    );
  });

  const followPointer = (event: PointerEvent<HTMLElement>) => {
    if (calm || !ready.current || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const spring = { type: "spring", stiffness: 70, damping: 20 } as const;
    animate(lightX, ((event.clientX - box.left) / box.width) * 100, spring);
    animate(lightY, ((event.clientY - box.top) / box.height) * 100, spring);
  };

  return (
    <section
      ref={section}
      onPointerMove={followPointer}
      className="relative h-svh min-h-120 overflow-hidden"
    >
      {/* Reaches one spare column past each side and one spare row above. The
          fixed pivot means adding rows below does not move the wall. */}
      <div
        aria-hidden
        className="absolute inset-x-[calc(-53.33%-0.333rem)] top-[calc(-92.88vw-0.44rem)] grid origin-[50%_calc(156.88vw+0.44rem)] transform-[perspective(120vw)_rotateX(8deg)_rotate(-16deg)] grid-cols-5 gap-4 md:inset-x-[calc(-36.8%-0.3rem)] md:top-[calc(-37.43vw-0.5rem)] md:origin-[50%_calc(88.43vw+0.5rem)] md:grid-cols-7 md:gap-6"
      >
        {COLUMNS.map((index) => (
          <WallColumn key={index} index={index} progress={progress} calm={calm} />
        ))}
      </div>

      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{ background: darkness }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-background via-background/80 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-35 bg-linear-to-b from-background via-background/75 via-45% to-transparent md:h-50"
      />

      <motion.div
        style={{ y: headlineY }}
        className="relative mx-auto flex h-full max-w-400 items-end px-6 pb-6 md:px-8 md:pb-8"
      >
        <LitHeadline
          text="We help connect the dots"
          wipe={wipe}
          className="type-headline max-w-[5.5em] md:max-w-[9.5em]"
        />
      </motion.div>
    </section>
  );
};

export default Hero;

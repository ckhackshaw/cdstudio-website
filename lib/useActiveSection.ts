import { useEffect, useState } from "react";

/** The index of the last of these elements to pass the upper part of the screen. */
export const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(0);
  const key = ids.join(" ");

  useEffect(() => {
    const elements = key
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((element) => element !== null);

    const update = () => {
      const line = window.innerHeight * 0.4;
      const passed = elements.filter(
        (element) => element.getBoundingClientRect().top <= line,
      ).length;
      setActive(Math.max(0, passed - 1));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [key]);

  return active;
};

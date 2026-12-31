import { useCallback, useSyncExternalStore } from "react";

/** Whether a media query matches. `onServer` is used until the page is ready. */
export const useMedia = (query: string, onServer = false) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => onServer,
  );
};

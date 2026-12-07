"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribes to a media query. The server snapshot is `serverDefault`, so
 * the first client render matches the server and there is no hydration error.
 */
export function useMediaQuery(query: string, serverDefault = false): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => serverDefault,
  );
}

export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}

/** Desktop runway from 900px wide and 560px tall; otherwise the touch layout. */
export function useIsDesktopRunway(): boolean {
  return useMediaQuery("(min-width: 900px) and (min-height: 560px)", true);
}

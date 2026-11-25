"use client";

import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(query: string | undefined, fallback = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!query) return () => {};
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = () => (query ? window.matchMedia(query).matches : fallback);

  return useSyncExternalStore(subscribe, getSnapshot, () => fallback);
}

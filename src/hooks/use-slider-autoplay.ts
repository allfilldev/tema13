"use client";

import { useEffect } from "react";
import type { CarouselApi } from "@/components/ui/carousel";

export function useSliderAutoplay(api: CarouselApi, delay: number | false) {
  useEffect(() => {
    if (!api || !delay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const stop = () => window.clearTimeout(timer);
    const start = () => {
      stop();
      timer = window.setTimeout(() => (api.canScrollNext() ? api.scrollNext() : api.scrollTo(0)), delay);
    };

    api.on("select", start);
    api.on("pointerDown", stop);
    api.on("pointerUp", start);
    start();

    return () => {
      stop();
      api.off("select", start);
      api.off("pointerDown", stop);
      api.off("pointerUp", start);
    };
  }, [api, delay]);
}

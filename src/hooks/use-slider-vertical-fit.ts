"use client";

import { useEffect, type RefObject } from "react";
import type { CarouselApi } from "@/components/ui/carousel";

export function useSliderVerticalFit(
  api: CarouselApi,
  frameRef: RefObject<HTMLElement | null>,
  active: boolean,
  visibleCount: number,
) {
  useEffect(() => {
    const frame = frameRef.current;
    if (!api || !frame || !active) return;

    const measure = () => {
      const nodes = api.slideNodes();
      nodes.forEach((node) => (node.style.minHeight = ""));
      const tallest = Math.max(...nodes.map((node) => node.offsetHeight));
      nodes.forEach((node) => (node.style.minHeight = `${tallest}px`));
      frame.style.height = `${tallest * visibleCount}px`;
    };

    measure();
    api.on("reInit", measure);
    window.addEventListener("resize", measure);
    return () => {
      api.off("reInit", measure);
      window.removeEventListener("resize", measure);
      api.slideNodes().forEach((node) => (node.style.minHeight = ""));
      frame.style.height = "";
    };
  }, [api, frameRef, active, visibleCount]);
}

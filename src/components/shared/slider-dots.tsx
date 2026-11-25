"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useCarousel } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type SliderDotsProps = {
  className?: string;
};

export function SliderDots({ className }: SliderDotsProps) {
  const { api } = useCarousel();

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!api) return () => {};
      api.on("select", onChange);
      api.on("reInit", onChange);
      return () => {
        api.off("select", onChange);
        api.off("reInit", onChange);
      };
    },
    [api],
  );

  const selected = useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const count = useSyncExternalStore(
    subscribe,
    () => api?.scrollSnapList().length ?? 0,
    () => 0,
  );

  if (count < 2) return null;

  return (
    <ul className={cn("m-0 list-none p-0 leading-none", className)}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="mr-5 inline-block last:mr-0">
          <button
            type="button"
            aria-label={`Slide ${index + 1}`}
            aria-current={index === selected ? "true" : undefined}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "relative size-2 rounded-full bg-primary transition-all duration-400 before:absolute before:top-1/2 before:left-1/2 before:-mt-3 before:-ml-3 before:size-6 before:rounded-full before:border before:border-primary before:opacity-0 before:transition-all before:duration-400 before:content-['']",
              index === selected && "before:opacity-100",
            )}
          />
        </li>
      ))}
    </ul>
  );
}

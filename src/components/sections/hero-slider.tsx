"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Children, useEffect, useState } from "react";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

type HeroSliderProps = {
  children: React.ReactNode;
  label: string;
  autoplay?: number;
};

const arrowClass =
  "my-[5px] inline-flex size-[60px] items-center justify-center border border-title/20 bg-white/15 text-white transition-all duration-400 hover:border-primary hover:bg-primary";

export function HeroSlider({ children, label, autoplay = 8000 }: HeroSliderProps) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % total), autoplay);
    return () => window.clearTimeout(timer);
  }, [active, autoplay, total]);

  const go = (step: number) => setActive((i) => (i + step + total) % total);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
    >
      <div className="relative z-2 grid overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} dari ${total}`}
            aria-hidden={index !== active}
            inert={index !== active}
            data-active={index === active}
            className={cn(
              "group/slide col-start-1 row-start-1 transition-opacity duration-1000",
              index === active ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 z-3 hidden xl:block">
        <Container className="flex h-full items-center">
          <div className="pointer-events-auto flex w-[60px] flex-col">
            <button type="button" aria-label="Slide sebelumnya" className={arrowClass} onClick={() => go(-1)}>
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label="Slide berikutnya" className={arrowClass} onClick={() => go(1)}>
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </Container>
      </div>
    </div>
  );
}

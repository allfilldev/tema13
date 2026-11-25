"use client";

import { Children, useRef, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useSliderAutoplay } from "@/hooks/use-slider-autoplay";
import { useSliderSelected } from "@/hooks/use-slider-selected";
import { useSliderVerticalFit } from "@/hooks/use-slider-vertical-fit";
import { cn } from "@/lib/utils";

type SliderProps = {
  children: React.ReactNode;
  label: string;
  className?: string;
  itemClassName?: string;
  contentClassName?: string;
  autoplay?: number | false;
  loop?: boolean;
  orientation?: "horizontal" | "vertical";
  verticalQuery?: string;
  visibleCount?: number;
  initialHeight?: string;
  controls?: React.ReactNode;
};

export function Slider({
  children,
  label,
  className,
  itemClassName,
  contentClassName,
  autoplay = 8000,
  loop = true,
  orientation = "horizontal",
  verticalQuery,
  visibleCount = 1,
  initialHeight,
  controls,
}: SliderProps) {
  const [api, setApi] = useState<CarouselApi>();
  const frameRef = useRef<HTMLDivElement>(null);

  const matchesVertical = useMediaQuery(verticalQuery, orientation === "vertical");
  const vertical = orientation === "vertical" && (verticalQuery ? matchesVertical : true);

  const selected = useSliderSelected(api);
  const slides = Children.toArray(children);

  useSliderAutoplay(api, autoplay);
  useSliderVerticalFit(api, frameRef, vertical, visibleCount);

  const total = slides.length;

  return (
    <Carousel
      setApi={setApi}
      orientation={vertical ? "vertical" : "horizontal"}
      opts={{ loop, align: "start", slidesToScroll: 1, duration: 30 }}
      aria-label={label}
      className={className}
    >
      <div
        ref={frameRef}
        className={cn(
          vertical && initialHeight,
          vertical && "[&>[data-slot=carousel-content]]:h-full",
        )}
      >
        <CarouselContent
          className={cn(
            "cursor-grab active:cursor-grabbing",
            vertical ? "mt-0 h-full" : "ml-0",
            contentClassName,
          )}
        >
          {slides.map((slide, index) => (
            <CarouselItem
              key={index}
              data-offset={(index - selected + total) % total}
              className={cn(
                "group/slide",
                vertical ? "basis-auto pt-0" : "pl-0",
                itemClassName,
              )}
            >
              {slide}
            </CarouselItem>
          ))}
        </CarouselContent>
      </div>
      {controls}
    </Carousel>
  );
}

"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCarousel } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type SliderArrowProps = {
  direction: "prev" | "next";
  label?: string;
  className?: string;
};

export function SliderArrow({ direction, label, className }: SliderArrowProps) {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();
  const Icon = direction === "prev" ? ArrowLeft : ArrowRight;

  return (
    <button
      type="button"
      aria-label={label ?? (direction === "prev" ? "Slide sebelumnya" : "Slide berikutnya")}
      disabled={direction === "prev" ? !canScrollPrev : !canScrollNext}
      onClick={direction === "prev" ? scrollPrev : scrollNext}
      className={cn(
        "z-2 inline-flex size-[60px] items-center justify-center rounded-full border border-title/20 bg-white text-title transition-all duration-400 hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40 max-lg:size-10",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-5 max-lg:size-3.5" />
    </button>
  );
}

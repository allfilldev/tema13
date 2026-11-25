import { HeroSlide } from "@/components/sections/hero-slide";
import { HeroSlider } from "@/components/sections/hero-slider";
import type { HeroSlideData } from "@/content/beranda";

type HeroSectionProps = {
  slides: HeroSlideData[];
};

export function HeroSection({ slides }: HeroSectionProps) {
  return (
    <section aria-label="Sorotan utama" className="relative">
      <HeroSlider label="Sorotan utama Bangun Cipta">
        {slides.map((slide, index) => (
          <HeroSlide key={slide.judul.join(" ")} slide={slide} utama={index === 0} />
        ))}
      </HeroSlider>
    </section>
  );
}

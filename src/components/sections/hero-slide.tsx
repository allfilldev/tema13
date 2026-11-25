import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { HeroSlideData } from "@/content/beranda";

type HeroSlideProps = {
  slide: HeroSlideData;
  utama?: boolean;
};

const judulClass =
  "block text-[64px] leading-[1.15] max-[1500px]:text-[56px] font-semibold text-white max-xl:text-[48px] max-md:text-[40px] max-sm:text-[30px] max-sm:leading-[1.2] max-[330px]:text-[26px] group-data-[active=true]/slide:animate-slide-in-down";

export function HeroSlide({ slide, utama = false }: HeroSlideProps) {
  const Heading = utama ? "h1" : "h2";
  return (
    <div className="relative flex flex-col justify-center pt-[130px] pb-10 lg:min-h-svh max-lg:pt-[125px] max-lg:pb-[50px]">
      <div className="absolute inset-0 bg-title">
        <Image
          src={slide.gambar.src}
          alt={slide.gambar.alt}
          fill
          sizes="100vw"
          quality={90}
          fetchPriority={utama ? "high" : "auto"}
          className="object-cover"
        />
        <Image
          src="/img/update1/hero/hero_overlay_7.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-title/35" />
      </div>
      <Container>
        <div className="relative z-4 pl-[560px] max-[1299px]:pl-[450px] max-xl:pl-0 max-md:text-center">
          <span className="relative mb-5 inline-block rounded-[15px] bg-primary/40 py-[3px] pr-[15px] pl-7 font-heading text-[18px] leading-6 font-semibold text-white capitalize after:absolute after:top-1/2 after:left-[15px] after:size-2 after:-translate-y-1/2 after:rounded-full after:bg-primary after:content-[''] max-sm:text-base group-data-[active=true]/slide:animate-slide-in-down group-data-[active=true]/slide:[animation-delay:0.5s]">
            {slide.subjudul}
          </span>
          <Heading className="m-0 text-white">
            <span className={cn(judulClass, "group-data-[active=true]/slide:[animation-delay:0.3s]")}>
              {slide.judul[0]}
            </span>
            <span
              className={cn(
                judulClass,
                "mb-5 group-data-[active=true]/slide:[animation-delay:0.1s]",
              )}
            >
              {slide.judul[1]}
            </span>
          </Heading>
          <p className="mb-6 max-w-[640px] text-[18px] leading-[1.6] font-light text-white max-lg:max-w-[580px] max-sm:text-base group-data-[active=true]/slide:animate-slide-in-up group-data-[active=true]/slide:[animation-delay:0.1s]">
            {slide.teks}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 max-md:justify-center group-data-[active=true]/slide:animate-slide-in-up group-data-[active=true]/slide:[animation-delay:0.3s]">
            <Button asChild variant="white" size="th">
              <Link href={slide.tombolUtama.href}>
                {slide.tombolUtama.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="theme" size="th">
              <Link href={slide.tombolKedua.href}>
                {slide.tombolKedua.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

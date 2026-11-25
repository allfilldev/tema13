import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ImageLightbox } from "@/components/shared/image-lightbox";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  judul: string;
  href: string;
  gambar: Gambar;
  sizes?: string;
  className?: string;
};

export function ProjectCard({ judul, href, gambar, sizes, className }: ProjectCardProps) {
  return (
    <div className={cn("group/project relative", className)}>
      <Image
        src={gambar.src}
        alt={gambar.alt}
        width={gambar.lebar}
        height={gambar.tinggi}
        sizes={sizes}
        className="h-auto w-full"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-primary opacity-0 transition-opacity duration-400 group-focus-within/project:opacity-90 group-hover/project:opacity-90"
      />
      <div className="absolute bottom-1/2 left-0 z-1 w-full translate-y-1/2 text-center opacity-0 transition-opacity duration-400 group-focus-within/project:opacity-100 group-hover/project:opacity-100">
        <ImageLightbox
          gambar={gambar}
          label={`Perbesar gambar: ${judul}`}
          className="inline-flex size-20 items-center justify-center rounded-full border border-white/20 bg-transparent text-white transition-all duration-400 hover:bg-white hover:text-primary"
        >
          <ArrowUpRight aria-hidden="true" className="size-6" />
        </ImageLightbox>
        <h4 className="mx-auto mt-[18px] mb-0 max-w-[202px] text-[24px] leading-[34px] max-md:text-[22px]">
          <Link
            href={href}
            className="bg-linear-to-l from-white to-white bg-[length:0_2px] bg-left-bottom bg-no-repeat text-white hover:bg-[length:100%_2px] hover:text-white"
          >
            {judul}
          </Link>
        </h4>
      </div>
    </div>
  );
}

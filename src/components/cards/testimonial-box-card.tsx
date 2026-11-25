import { Quote } from "lucide-react";
import Image from "next/image";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

type TestimonialBoxCardProps = {
  nama: string;
  jabatan: string;
  kutipan: string;
  foto: Gambar;
  className?: string;
};

export function TestimonialBoxCard({
  nama,
  jabatan,
  kutipan,
  foto,
  className,
}: TestimonialBoxCardProps) {
  return (
    <div className={cn("bg-smoke px-[60px] py-[50px] max-sm:p-[30px]", className)}>
      <div className="mb-[30px] flex items-center border-b border-title/10 pb-[30px]">
        <div className="relative mr-[50px] shrink-0 max-sm:mr-[30px]">
          <Image
            src={foto.src}
            alt={foto.alt}
            width={foto.lebar}
            height={foto.tinggi}
            className="size-[100px] rounded-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute top-1/2 right-0 flex size-10 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white"
          >
            <Quote className="size-[18px] fill-current" />
          </div>
        </div>
        <div>
          <h3 className="h4 mt-[-0.3em] mb-[5px] leading-8">{nama}</h3>
          <span className="mb-0 block font-heading text-sm leading-6 font-bold text-foreground">
            {jabatan}
          </span>
        </div>
      </div>
      <p className="-mb-[0.45em] text-[18px] leading-8 font-normal text-foreground">{kutipan}</p>
    </div>
  );
}

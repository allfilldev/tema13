import Image from "next/image";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  nama: string;
  jabatan: string;
  kutipan: string;
  foto: Gambar;
  className?: string;
};

export function TestimonialCard({ nama, jabatan, kutipan, foto, className }: TestimonialCardProps) {
  return (
    <div className={cn("pl-[60px] max-xl:bg-white max-xl:px-[60px] max-lg:px-[30px]", className)}>
      <div className="flex gap-10 border-b border-title/10 pt-[30px] pb-[22px] group-data-[offset=2]/slide:border-b-0 max-sm:block max-sm:border-b-0">
        <div className="shrink-0 max-sm:mb-5">
          <Image
            src={foto.src}
            alt={foto.alt}
            width={foto.lebar}
            height={foto.tinggi}
            className="size-[100px] rounded-full border-[6px] border-white object-cover transition-all duration-400 group-data-[offset=0]/slide:border-smoke-2"
          />
        </div>
        <div>
          <p className="mb-5 text-[18px] leading-[30px] font-normal text-title max-lg:max-w-[450px] max-sm:text-base max-sm:leading-[inherit]">
            {kutipan}
          </p>
          <div className="flex justify-between max-[375px]:items-center">
            <div>
              <h3 className="h4 mt-[-0.3em] mb-0 text-[20px] leading-[30px] font-bold">{nama}</h3>
              <span className="block font-heading text-sm leading-6 font-medium text-title">
                {jabatan}
              </span>
            </div>
            <div className="shrink-0">
              <Image
                src="/img/icon/quote2.svg"
                alt=""
                width={70}
                height={55}
                className="h-auto w-[70px] max-sm:w-[50px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

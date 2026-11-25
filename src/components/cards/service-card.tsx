import Image from "next/image";
import Link from "next/link";
import { HalfLineLink } from "@/components/shared/half-line-link";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  judul: string;
  ringkasan: string;
  href: string;
  gambar: Gambar;
  ikon: string;
  teksTombol: string;
  sizes?: string;
  className?: string;
};

export function ServiceCard({
  judul,
  ringkasan,
  href,
  gambar,
  ikon,
  teksTombol,
  sizes = "(min-width: 1200px) 410px, (min-width: 768px) 50vw, 100vw",
  className,
}: ServiceCardProps) {
  return (
    <article className={cn("group/card", className)}>
      <Image
        src={gambar.src}
        alt={gambar.alt}
        width={gambar.lebar}
        height={gambar.tinggi}
        sizes={sizes}
        className="h-auto w-full"
      />
      <div className="relative -mt-[123px] mr-[30px] ml-[30px] bg-white px-10 pb-[30px] shadow-[0_10px_50px] shadow-black/8 max-xl:-mt-[50px] max-xl:px-[30px] max-[375px]:mx-0">
        <div
          aria-hidden="true"
          className="relative z-0 -mb-[26px] flex h-20 w-[110px] -translate-y-1/2 items-center justify-center before:absolute before:top-[3px] before:left-[3px] before:z-0 before:size-full before:-skew-x-[10deg] before:rounded-[5px] before:border-[5px] before:border-smoke before:content-[''] after:absolute after:top-0 after:left-0 after:-z-1 after:size-full after:-skew-x-[10deg] after:rounded-[5px] after:bg-primary after:content-['']"
        >
          <Image
            src={ikon}
            alt=""
            width={50}
            height={50}
            className="h-auto w-auto brightness-[999] transition-transform duration-200 group-hover/card:rotate-y-180"
          />
        </div>
        <h3 className="h4 mt-[-0.34em] mb-2 font-bold max-lg:text-[22px]">
          <Link
            href={href}
            className="bg-linear-to-l from-primary to-primary bg-[length:0_2px] bg-left-bottom bg-no-repeat text-title hover:bg-[length:100%_2px] group-hover/card:text-primary"
          >
            {judul}
          </Link>
        </h3>
        <p className="mb-3 max-w-[250px] text-foreground">{ringkasan}</p>
        <HalfLineLink href={href} className="font-sans">
          {teksTombol}
        </HalfLineLink>
      </div>
    </article>
  );
}

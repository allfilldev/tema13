import { CircleCheck, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { PaketHarga } from "@/content/halaman-layanan";
import { cn } from "@/lib/utils";

type PriceCardProps = {
  paket: PaketHarga;
  teksPita: string;
  teksTombol: string;
  href: string;
  className?: string;
};

export function PriceCard({ paket, teksPita, teksTombol, href, className }: PriceCardProps) {
  const { nama, harga, satuan, keterangan, fitur, unggulan } = paket;

  return (
    <article
      className={cn(
        "relative overflow-hidden bg-smoke p-[50px] max-lg:p-10 max-[375px]:px-[30px]",
        className,
      )}
    >
      {unggulan ? (
        <span className="absolute top-[33px] -right-[61px] z-1 rotate-45 bg-primary px-[55px] py-0.5 font-heading text-sm font-bold text-white">
          {teksPita}
        </span>
      ) : null}
      <div aria-hidden="true" className="absolute top-0 left-0 w-full opacity-[0.03]">
        <Image
          src="/img/bg/pricing-box-bg.png"
          alt=""
          width={410}
          height={387}
          className="h-auto w-full"
        />
      </div>
      <div className="relative">
        <h3 className="mt-[-0.35em] mb-[17px] text-2xl leading-[1.417] font-bold">{nama}</h3>
        <p className="relative mb-[9px] block w-fit max-w-full pr-11 font-heading text-[45px] leading-none font-extrabold text-title max-md:text-[40px]">
          {harga}
          <span className="absolute bottom-[7px] left-[calc(100%-44px)] font-sans text-sm font-bold whitespace-nowrap text-foreground">
            {satuan}
          </span>
        </p>
        <p className="mb-7 border-b border-title/10 pb-[25px] text-foreground">{keterangan}</p>
        <ul className="m-0 mb-[45px] list-none p-0 max-[375px]:mb-[35px]">
          {fitur.map((item) => (
            <li
              key={item.teks}
              className="mb-[18px] flex items-start gap-2 text-base text-title last:mb-0"
            >
              {item.tersedia ? (
                <CircleCheck
                  aria-hidden="true"
                  className="mt-[3px] size-[18px] shrink-0 fill-primary stroke-white"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="mt-[3px] flex size-[18px] shrink-0 items-center justify-center rounded-full bg-white text-light"
                >
                  <X className="size-[11px]" strokeWidth={3} />
                </span>
              )}
              <span className={cn(!item.tersedia && "text-light")}>
                {item.tersedia ? null : <span className="sr-only">Tidak tersedia: </span>}
                {item.teks}
              </span>
            </li>
          ))}
        </ul>
        <Button
          asChild
          variant={unggulan ? "theme" : "dark"}
          size="th"
          className={cn(
            "px-[65px] py-[22px] before:hidden after:hidden max-lg:px-[30px] max-md:py-[18px]",
            unggulan ? "hover:bg-title" : "hover:bg-primary",
          )}
        >
          <Link href={href}>{teksTombol}</Link>
        </Button>
      </div>
    </article>
  );
}

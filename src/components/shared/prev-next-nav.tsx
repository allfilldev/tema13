import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

export type PrevNextItem = {
  href: string;
  label: string;
  gambar: Gambar;
};

type PrevNextNavProps = {
  sebelumnya: PrevNextItem;
  berikutnya: PrevNextItem;
  indeksHref: string;
  indeksLabel: string;
  compact?: boolean;
  className?: string;
};

const iconClass =
  "inline-flex size-[50px] flex-none items-center justify-center rounded-full bg-primary text-white transition-colors duration-400 group-hover/nav:bg-title max-[375px]:size-10";

export function PrevNextNav({
  sebelumnya,
  berikutnya,
  indeksHref,
  indeksLabel,
  compact = false,
  className,
}: PrevNextNavProps) {
  const textClass = cn(
    "min-w-0 text-balance",
    compact ? "max-xl:hidden" : "max-md:hidden",
  );
  const thumbClass = cn(
    "h-auto flex-none",
    compact ? "w-20" : "w-[100px] max-[375px]:w-20",
  );

  return (
    <nav aria-label="Navigasi" className={className}>
      <ul
        className={cn(
          "m-0 flex list-none items-center justify-between border-y border-title/10 p-0 py-10",
          compact && "mt-10 border-b-0",
          !compact && "mt-[35px]",
        )}
      >
        <li className="max-w-[258px] font-heading text-xl font-bold">
          <Link
            href={sebelumnya.href}
            className="group/nav flex items-center text-title hover:text-primary"
          >
            <span className="mr-[30px] inline-flex flex-none items-center">
              <span className={cn(iconClass, "-ml-[25px] translate-x-1/2 max-[375px]:-ml-5")}>
                <ArrowLeft aria-hidden="true" className="size-4" />
              </span>
              <Image
                src={sebelumnya.gambar.src}
                alt={sebelumnya.gambar.alt}
                width={sebelumnya.gambar.lebar}
                height={sebelumnya.gambar.tinggi}
                className={thumbClass}
              />
            </span>
            <span className={textClass}>
              <span className="sr-only">Sebelumnya: </span>
              {sebelumnya.label}
            </span>
          </Link>
        </li>
        <li className="font-heading text-xl font-bold">
          <Link
            href={indeksHref}
            aria-label={indeksLabel}
            className={cn(
              "inline-flex text-title hover:text-primary",
              compact && "max-[375px]:hidden",
            )}
          >
            <LayoutGrid aria-hidden="true" className="size-[50px] stroke-[1] max-[375px]:size-10" />
          </Link>
        </li>
        <li className="max-w-[258px] text-right font-heading text-xl font-bold">
          <Link
            href={berikutnya.href}
            className="group/nav flex items-center justify-end text-title hover:text-primary"
          >
            <span className={textClass}>
              <span className="sr-only">Berikutnya: </span>
              {berikutnya.label}
            </span>
            <span className="ml-[30px] inline-flex flex-none items-center">
              <Image
                src={berikutnya.gambar.src}
                alt={berikutnya.gambar.alt}
                width={berikutnya.gambar.lebar}
                height={berikutnya.gambar.tinggi}
                className={thumbClass}
              />
              <span className={cn(iconClass, "-mr-[25px] -translate-x-1/2 max-[375px]:-mr-5")}>
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

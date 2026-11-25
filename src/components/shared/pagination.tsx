import { ChevronsLeft, ChevronsRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type PaginationProps = {
  halamanAktif: number;
  totalHalaman: number;
  hrefHalaman: (halaman: number) => string;
  className?: string;
};

const itemClass =
  "relative z-1 inline-flex size-[50px] items-center justify-center rounded-full border border-navy/10 bg-transparent font-heading text-base font-bold text-title max-md:size-10 max-md:text-sm";
const hoverClass = "hover:bg-primary hover:text-white";

export function Pagination({
  halamanAktif,
  totalHalaman,
  hrefHalaman,
  className,
}: PaginationProps) {
  if (totalHalaman <= 1) return null;

  const nomor = Array.from({ length: totalHalaman }, (_, index) => index + 1);
  const adaSebelumnya = halamanAktif > 1;
  const adaBerikutnya = halamanAktif < totalHalaman;

  return (
    <nav aria-label="Paginasi" className={cn("mb-[30px]", className)}>
      <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        <li>
          {adaSebelumnya ? (
            <Link
              href={hrefHalaman(halamanAktif - 1)}
              aria-label="Halaman sebelumnya"
              className={cn(itemClass, hoverClass)}
            >
              <ChevronsLeft aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <span aria-hidden="true" className={cn(itemClass, "opacity-40")}>
              <ChevronsLeft className="size-4" />
            </span>
          )}
        </li>
        {nomor.map((halaman) => {
          const aktif = halaman === halamanAktif;
          return (
            <li key={halaman}>
              <Link
                href={hrefHalaman(halaman)}
                aria-label={`Halaman ${halaman}`}
                aria-current={aktif ? "page" : undefined}
                className={cn(itemClass, hoverClass, aktif && "bg-primary text-white")}
              >
                {String(halaman).padStart(2, "0")}
              </Link>
            </li>
          );
        })}
        <li>
          {adaBerikutnya ? (
            <Link
              href={hrefHalaman(halamanAktif + 1)}
              aria-label="Halaman berikutnya"
              className={cn(itemClass, hoverClass)}
            >
              <ChevronsRight aria-hidden="true" className="size-4" />
            </Link>
          ) : (
            <span aria-hidden="true" className={cn(itemClass, "opacity-40")}>
              <ChevronsRight className="size-4" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}

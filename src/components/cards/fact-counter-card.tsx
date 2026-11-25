import Image from "next/image";
import { CounterNumber } from "@/components/shared/counter-number";
import { IconBadge } from "@/components/shared/icon-badge";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

type FactCounterCardProps = {
  ikon: Gambar;
  nilai: number;
  label: string;
  akhiran?: string;
  className?: string;
};

export function FactCounterCard({
  ikon,
  nilai,
  label,
  akhiran = "+",
  className,
}: FactCounterCardProps) {
  return (
    <div className={cn("group/fact relative z-1 text-center", className)}>
      <IconBadge
        size="lg"
        className="mx-auto mb-2.5 border-navy after:-left-[7px] group-hover/fact:after:animate-ring-spin"
      >
        <Image src={ikon.src} alt={ikon.alt} width={ikon.lebar} height={ikon.tinggi} />
      </IconBadge>
      <h3 className="mb-0 text-[45px] font-extrabold text-white">
        <CounterNumber value={nilai} />
        {akhiran}
      </h3>
      <p className="-mb-[0.5em] font-heading text-base font-semibold text-white">{label}</p>
    </div>
  );
}

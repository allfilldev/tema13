import Image from "next/image";
import { CounterNumber } from "@/components/shared/counter-number";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

type CounterCardProps = {
  ikon: Gambar;
  nilai: number;
  label: string;
  akhiran?: string;
  className?: string;
};

export function CounterCard({ ikon, nilai, label, akhiran = "+", className }: CounterCardProps) {
  return (
    <div className={cn("group/counter flex gap-[30px] max-xl:inline-flex max-xl:text-left", className)}>
      <div className="transition-all duration-400 group-hover/counter:rotate-y-180">
        <Image src={ikon.src} alt={ikon.alt} width={ikon.lebar} height={ikon.tinggi} />
      </div>
      <div>
        <h2 className="mt-[-0.25em] mb-[5px] text-[45px] leading-[55px] font-extrabold">
          <CounterNumber value={nilai} />
          {akhiran}
        </h2>
        <p className="mb-[-0.4em] max-w-[154px] font-heading text-base leading-[26px] font-semibold">
          {label}
        </p>
      </div>
    </div>
  );
}

import Image from "next/image";
import { cn } from "@/lib/utils";

type BenefitCardProps = {
  judul: string;
  teks: string;
  ikon: string;
  variant?: "default" | "compact";
  className?: string;
};

export function BenefitCard({
  judul,
  teks,
  ikon,
  variant = "default",
  className,
}: BenefitCardProps) {
  const compact = variant === "compact";

  return (
    <div
      className={cn(
        "group/benefit relative z-1 overflow-hidden bg-white shadow-[0_10px_50px] shadow-black/8 transition-all duration-400 hover:bg-primary",
        compact
          ? "my-[15px] p-[30px] shadow-[0_5px_15px]"
          : "px-10 pt-10 pb-[31px] max-xl:px-7 max-xl:pt-[30px] max-xl:pb-[21px]",
        className,
      )}
    >
      <div className="relative z-1 mb-[18px]">
        <Image
          src={ikon}
          alt=""
          width={60}
          height={60}
          className="transition-all duration-400 group-hover/benefit:rotate-y-180 group-hover/benefit:brightness-[9999]"
        />
      </div>
      <h3 className="h6 mb-[15px] font-bold text-title transition-colors duration-400 group-hover/benefit:text-white max-xl:text-[22px] max-lg:text-[19px]">
        {judul}
      </h3>
      <p className="mb-0 text-foreground transition-colors duration-400 group-hover/benefit:text-white">
        {teks}
      </p>
    </div>
  );
}

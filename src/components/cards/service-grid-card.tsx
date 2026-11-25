import Image from "next/image";
import Link from "next/link";
import { HalfLineLink } from "@/components/shared/half-line-link";
import { cn } from "@/lib/utils";

type ServiceGridCardProps = {
  judul: string;
  ringkasan: string;
  href: string;
  ikon: string;
  teksTombol: string;
  className?: string;
};

export function ServiceGridCard({
  judul,
  ringkasan,
  href,
  ikon,
  teksTombol,
  className,
}: ServiceGridCardProps) {
  return (
    <article
      className={cn(
        "group/service relative z-1 flex overflow-hidden bg-smoke p-10 transition-all duration-400 hover:bg-primary max-xl:block max-md:text-center max-[375px]:p-[30px]",
        className,
      )}
    >
      <div className="mr-[30px] inline-block flex-none transition-all duration-400 group-hover/service:brightness-[999] group-hover/service:rotate-y-180 max-xl:mr-0 max-xl:mb-[25px]">
        <Image src={ikon} alt="" width={75} height={76} className="h-auto w-auto" />
      </div>
      <div>
        <h3 className="h4">
          <Link
            href={href}
            className="bg-linear-to-l from-white to-white bg-[length:0_2px] bg-left-bottom bg-no-repeat text-title hover:bg-[length:100%_2px] group-hover/service:text-white"
          >
            {judul}
          </Link>
        </h3>
        <p className="-mb-[0.5em] max-w-[300px] text-foreground transition-all duration-400 group-hover/service:text-white max-md:mx-auto">
          {ringkasan}
        </p>
        <HalfLineLink
          href={href}
          className="mt-[35px] group-hover/service:text-white group-hover/service:before:bg-white"
        >
          {teksTombol}
        </HalfLineLink>
      </div>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { IconBadge } from "@/components/shared/icon-badge";
import { cn } from "@/lib/utils";

type HighlightCardProps = {
  judul: string;
  teks: string;
  href: string;
  ikon: string;
  className?: string;
};

export function HighlightCard({ judul, teks, href, ikon, className }: HighlightCardProps) {
  return (
    <article
      className={cn(
        "group/highlight relative z-1 overflow-hidden bg-smoke p-10 transition-all duration-400 hover:bg-primary xl:flex",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 -z-1 opacity-10 transition-all duration-400 group-hover/highlight:opacity-30"
      >
        <Image src="/img/shape/service-box-shape2.png" alt="" width={300} height={275} />
      </div>
      <div className="relative z-1 mb-[18px] xl:mb-0">
        <IconBadge
          size="lg"
          className="xl:mr-5 group-hover/highlight:border-primary group-hover/highlight:bg-white group-hover/highlight:after:animate-ring-spin group-hover/highlight:after:border-white"
        >
          <Image
            src={ikon}
            alt=""
            width={50}
            height={50}
            className="brightness-[999] transition-all duration-400 group-hover/highlight:brightness-100"
          />
        </IconBadge>
      </div>
      <div>
        <h3 className="h5 mb-2.5 font-bold">
          <Link
            href={href}
            className="text-title group-hover/highlight:text-white"
          >
            {judul}
          </Link>
        </h3>
        <p className="-mb-[0.5em] max-w-[300px] text-foreground transition-all duration-400 group-hover/highlight:text-white">
          {teks}
        </p>
      </div>
    </article>
  );
}

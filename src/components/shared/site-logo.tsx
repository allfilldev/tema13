import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function SiteLogo({ className, onClick }: SiteLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, ke beranda`}
      className={cn("inline-flex h-10 shrink-0 items-center gap-2.5", className)}
      onClick={onClick}
    >
      <Image
        src="/img/logo/mark-white.png"
        alt=""
        width={296}
        height={274}
        className="h-9 w-auto"
      />
      <span className="font-heading text-[26px] leading-none whitespace-nowrap font-bold tracking-tight text-white">
        {siteConfig.name}
      </span>
    </Link>
  );
}

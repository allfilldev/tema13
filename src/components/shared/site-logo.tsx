import { Building2 } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  variant?: "default" | "white";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export function SiteLogo({ variant = "default", className, onClick }: SiteLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, ke beranda`}
      className={cn("inline-flex h-10 shrink-0 items-center gap-2.5", className)}
      onClick={onClick}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex size-10 items-center justify-center",
          variant === "white" ? "bg-white text-primary" : "bg-primary text-white",
        )}
      >
        <Building2 className="size-6" />
      </span>
      <span className="font-heading text-[26px] leading-none whitespace-nowrap font-bold tracking-tight text-white">
        {siteConfig.name}
      </span>
    </Link>
  );
}

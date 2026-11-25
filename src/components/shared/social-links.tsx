import type { ComponentType, SVGProps } from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/shared/social-icons";

export type SocialItem = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const defaultSocialItems: SocialItem[] = [
  { label: "Facebook", href: siteConfig.social.facebook, icon: FacebookIcon },
  { label: "Twitter", href: siteConfig.social.twitter, icon: TwitterIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedinIcon },
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    icon: InstagramIcon,
  },
];

type SocialLinksProps = {
  items?: SocialItem[];
  variant?: "circle" | "plain" | "light" | "white";
  className?: string;
};

export function SocialLinks({
  items = defaultSocialItems,
  variant = "circle",
  className,
}: SocialLinksProps) {
  return (
    <div
      className={cn(
        "flex",
        variant === "plain" ? "gap-[15px]" : "gap-2.5",
        className,
      )}
    >
      {items.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={cn(
            "inline-flex items-center justify-center",
            variant === "circle" &&
              "size-[45px] rounded-full bg-white/10 text-light hover:bg-primary hover:text-white",
            variant === "light" &&
              "size-[45px] rounded-full bg-smoke text-title hover:bg-primary hover:text-white",
            variant === "white" &&
              "size-[45px] rounded-full bg-white text-title hover:bg-primary hover:text-white",
            variant === "plain" && "text-base text-white hover:text-primary",
          )}
        >
          <Icon className="size-4" />
        </a>
      ))}
    </div>
  );
}

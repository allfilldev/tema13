import Link from "next/link";
import { ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type WidgetNavLink = { href: string; label: string };

type WidgetNavMenuProps = {
  links: readonly WidgetNavLink[];
  className?: string;
  linkClassName?: string;
};

export function WidgetNavMenu({ links, className, linkClassName }: WidgetNavMenuProps) {
  return (
    <ul className={cn("-my-[5px] list-none p-0 [&>li:last-child>a]:mb-0", className)}>
      {links.map((link) => (
        <li key={link.href + link.label} className="block">
          <Link
            href={link.href}
            className={cn(
              "group relative mb-4 block w-max max-w-full font-sans text-base font-medium text-light hover:pl-5 hover:text-primary xl:mb-[21px]",
              linkClassName,
            )}
          >
            <ChevronsRight
              aria-hidden
              className="absolute top-0.5 left-0 size-[0.9em] text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

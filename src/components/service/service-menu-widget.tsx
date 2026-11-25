import { ChevronsRight } from "lucide-react";
import Link from "next/link";
import { SidebarWidget } from "@/components/shared/sidebar-widget";
import { cn } from "@/lib/utils";

type ServiceMenuWidgetProps = {
  title: string;
  links: readonly { href: string; label: string }[];
  activeHref?: string;
};

export function ServiceMenuWidget({ title, links, activeHref }: ServiceMenuWidgetProps) {
  return (
    <SidebarWidget title={title}>
      <nav aria-label={title}>
        <ul className="m-0 -mt-[17px] list-none p-0">
          {links.map((link) => {
            const active = link.href === activeHref;
            return (
              <li key={link.href} className="relative block">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative block border-b border-border py-[15px] pr-5 text-base leading-[1.313] font-medium transition-all duration-400 last:border-b-0 last:pb-0 hover:pl-[25px] hover:text-primary",
                    active ? "pl-[25px] text-primary" : "text-foreground",
                  )}
                >
                  <ChevronsRight
                    aria-hidden="true"
                    className={cn(
                      "absolute top-[17px] left-0 size-[0.95em] text-primary opacity-0 transition-opacity duration-400 group-hover:opacity-100",
                      active && "opacity-100",
                    )}
                  />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </SidebarWidget>
  );
}

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SidebarWidget } from "@/components/shared/sidebar-widget";

export type CategoryItem = { label: string; href: string; jumlah: number };

type CategoryWidgetProps = {
  title: string;
  items: readonly CategoryItem[];
};

export function CategoryWidget({ title, items }: CategoryWidgetProps) {
  return (
    <SidebarWidget compact title={title}>
      <ul className="m-0 -mt-[17px] list-none p-0">
        {items.map((item) => (
          <li key={item.href} className="group/cat relative block">
            <Link
              href={item.href}
              className="group/link relative block border-b border-border py-[15px] pr-5 pl-0 text-base leading-[1.313] font-medium text-foreground transition-all duration-400 group-last/cat:border-b-0 group-last/cat:pb-0 hover:pl-[25px] hover:text-primary"
            >
              <ArrowRight
                aria-hidden="true"
                className="absolute top-[17px] left-0 size-4 text-primary opacity-0 transition-opacity duration-400 group-hover/link:opacity-100"
              />
              {item.label}
            </Link>
            <span
              aria-hidden="true"
              className="absolute top-[13px] right-0 text-base transition-colors duration-400 group-hover/cat:text-primary"
            >
              ({String(item.jumlah).padStart(2, "0")})
            </span>
          </li>
        ))}
      </ul>
    </SidebarWidget>
  );
}

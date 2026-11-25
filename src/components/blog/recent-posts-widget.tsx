import { CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SidebarWidget } from "@/components/shared/sidebar-widget";
import { formatTanggal } from "@/content/berita";
import type { Gambar } from "@/content/tipe";

export type RecentPostItem = {
  href: string;
  judul: string;
  tanggal: string;
  gambar: Gambar;
};

type RecentPostsWidgetProps = {
  title: string;
  items: readonly RecentPostItem[];
};

export function RecentPostsWidget({ title, items }: RecentPostsWidgetProps) {
  return (
    <SidebarWidget compact title={title}>
      <ul className="m-0 list-none p-0">
        {items.map((item) => (
          <li
            key={item.href}
            className="group/recent mb-[30px] flex items-center border-b border-border pb-[30px] last:mb-0 last:border-0 last:pb-0"
          >
            <Link href={item.href} className="mr-[15px] block w-20 flex-none overflow-hidden">
              <Image
                src={item.gambar.src}
                alt={item.gambar.alt}
                width={item.gambar.lebar}
                height={item.gambar.tinggi}
                className="h-auto w-full transition-transform duration-400 ease-in-out group-hover/recent:scale-110"
              />
            </Link>
            <div>
              <p className="mb-0 text-sm leading-normal font-medium">
                <CalendarDays
                  aria-hidden="true"
                  className="mr-1.5 inline size-3.5 -translate-y-px text-primary"
                />
                <time dateTime={item.tanggal}>{formatTanggal(item.tanggal)}</time>
              </p>
              <h4 className="m-0 text-base leading-[26px] font-bold capitalize">
                <Link href={item.href} className="text-inherit hover:text-primary">
                  {item.judul}
                </Link>
              </h4>
            </div>
          </li>
        ))}
      </ul>
    </SidebarWidget>
  );
}

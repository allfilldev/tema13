"use client";

import { useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NavLink } from "@/components/layout/nav-link";
import { SiteLogo } from "@/components/shared/site-logo";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  items: readonly { href: string; label: string }[];
  triggerClassName?: string;
};

export function MobileMenu({ items, triggerClassName }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Buka menu"
          className={cn(
            "inline-flex size-14 items-center justify-center rounded-none bg-primary text-white hover:bg-title",
            triggerClassName,
          )}
        >
          <Menu className="size-5" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="left"
        showCloseButton={false}
        overlayClassName="z-[999999] bg-black/60 backdrop-blur-none duration-500"
        className="z-[999999] gap-0 rounded-none border-primary bg-background p-0 text-center duration-500 data-[side=left]:w-full data-[side=left]:max-w-[310px] data-[side=left]:border-r-[3px] data-[side=left]:data-open:slide-in-from-left-full data-[side=left]:data-closed:slide-out-to-left-full data-[side=left]:sm:max-w-[310px] max-[400px]:data-[side=left]:max-w-[270px] max-[400px]:data-[side=left]:sm:max-w-[270px]"
      >
        <SheetTitle className="sr-only">Menu navigasi</SheetTitle>
        <SheetDescription className="sr-only">
          Daftar halaman utama situs.
        </SheetDescription>

        <SheetClose asChild>
          <button
            type="button"
            aria-label="Tutup menu"
            className="absolute top-[25px] -right-[16.5px] z-[1] inline-flex size-[33px] items-center justify-center rounded-full bg-primary text-white hover:bg-title"
          >
            <X className="size-[18px]" />
          </button>
        </SheetClose>

        <div className="bg-title pt-10 pb-[30px] text-center">
          <SiteLogo onClick={() => setOpen(false)} />
        </div>

        <nav
          aria-label="Menu utama"
          className="mt-[33px] max-h-[calc(100vh-200px)] overflow-y-auto pb-10 text-left"
        >
          <ul className="m-0 list-none px-10 max-[400px]:px-5">
            {items.map((item) => (
              <li
                key={item.href}
                className="border-b border-primary/10 last:border-b-0"
              >
                <NavLink
                  href={item.href}
                  onNavigate={() => setOpen(false)}
                  className="relative block py-3 pl-[18px] text-base leading-[1.4] text-title capitalize hover:text-primary"
                  activeClassName="text-primary"
                >
                  <ChevronRight
                    aria-hidden
                    className="absolute top-[14px] left-0 size-4"
                  />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

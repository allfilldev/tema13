"use client";

import { useState } from "react";
import { LayoutGrid, X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type SideMenuProps = {
  children: React.ReactNode;
  triggerClassName?: string;
};

export function SideMenu({ children, triggerClassName }: SideMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Buka panel informasi"
          className={cn("text-white hover:text-primary", triggerClassName)}
        >
          <LayoutGrid className="size-7" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        overlayClassName="z-[99999] bg-black/75 backdrop-blur-none duration-500"
        className="z-[99999] gap-0 rounded-none border-0 bg-title p-0 text-white duration-500 data-[side=right]:w-full data-[side=right]:max-w-[450px] data-[side=right]:border-l-0 data-[side=right]:data-open:slide-in-from-right-full data-[side=right]:data-closed:slide-out-to-right-full data-[side=right]:sm:max-w-[450px]"
      >
        <SheetTitle className="sr-only">Informasi perusahaan</SheetTitle>
        <SheetDescription className="sr-only">
          Tentang perusahaan, kontak, dan tautan halaman.
        </SheetDescription>

        <SheetClose asChild>
          <button
            type="button"
            aria-label="Tutup panel informasi"
            className="absolute top-5 right-5 z-[1] inline-flex size-[50px] items-center justify-center rounded-full border-2 border-title bg-white text-title hover:rotate-90 hover:border-primary hover:text-primary"
          >
            <X className="size-6" />
          </button>
        </SheetClose>

        <div
          className="h-full overflow-y-auto px-[30px] py-20"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}

"use client";

import { useRef, useState } from "react";
import Form from "next/form";
import { Search, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SearchDialogProps = {
  action?: string;
  name?: string;
  placeholder?: string;
  triggerClassName?: string;
};

export function SearchDialog({
  action = "/berita",
  name = "cari",
  placeholder = "Apa yang Anda cari?",
  triggerClassName,
}: SearchDialogProps) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Buka pencarian"
          className={triggerClassName}
        >
          <Search className="size-4" />
        </button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          inputRef.current?.focus();
        }}
        className="group/search top-0 left-0 z-[99999] flex h-full w-full max-w-none translate-x-0 translate-y-0 items-center justify-center rounded-none bg-black/95 p-0 ring-0 duration-400 sm:max-w-none"
      >
        <DialogTitle className="sr-only">Pencarian</DialogTitle>
        <DialogDescription className="sr-only">
          Ketik kata kunci lalu tekan Enter untuk mencari artikel.
        </DialogDescription>

        <DialogClose asChild>
          <button
            type="button"
            aria-label="Tutup pencarian"
            className="absolute top-10 right-10 inline-flex size-[60px] items-center justify-center rounded-full border border-primary bg-transparent text-primary hover:rotate-90 hover:border-transparent hover:bg-white hover:text-foreground max-sm:top-5 max-sm:right-5"
          >
            <X className="size-[22px]" />
          </button>
        </DialogClose>

        <Form
          action={action}
          role="search"
          onSubmit={() => setOpen(false)}
          className={cn(
            "relative w-full max-w-[600px] scale-0 px-4 pb-10 transition-transform duration-400 xl:max-w-[700px]",
            "group-data-[state=open]/search:scale-100 group-data-[state=open]/search:delay-500",
          )}
        >
          <Input
            ref={inputRef}
            type="text"
            name={name}
            required
            autoComplete="off"
            placeholder={placeholder}
            aria-label="Kata kunci pencarian"
            variant="pill"
            size="lg"
            className="pr-[85px]"
          />
          <button
            type="submit"
            aria-label="Cari"
            className="absolute top-0 right-7 inline-flex size-[70px] items-center justify-center text-white hover:scale-110"
          >
            <Search className="size-6" />
          </button>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

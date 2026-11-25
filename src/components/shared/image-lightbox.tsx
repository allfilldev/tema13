"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Gambar } from "@/content/tipe";

type ImageLightboxProps = {
  gambar: Gambar;
  label: string;
  className?: string;
  children: React.ReactNode;
};

export function ImageLightbox({ gambar, label, className, children }: ImageLightboxProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" aria-label={label} className={className}>
          {children}
        </button>
      </DialogTrigger>
      <DialogContent className="w-fit max-w-[calc(100%-2rem)] gap-0 bg-transparent p-0 ring-0 sm:max-w-[calc(100%-2rem)]">
        <DialogTitle className="sr-only">{gambar.alt}</DialogTitle>
        <DialogDescription className="sr-only">
          Gambar diperbesar. Tekan Esc untuk menutup.
        </DialogDescription>
        <Image
          src={gambar.src}
          alt={gambar.alt}
          width={gambar.lebar}
          height={gambar.tinggi}
          className="h-auto max-h-[85vh] w-auto max-w-full object-contain"
        />
      </DialogContent>
    </Dialog>
  );
}

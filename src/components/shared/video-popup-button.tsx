"use client";

import { Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const variants = {
  round: {
    root: "before:rounded-full after:rounded-full",
    icon: "size-[60px] rounded-full bg-white text-primary group-hover/play:bg-primary group-hover/play:text-white",
    glyph: "size-[18px]",
  },
  square: {
    root: "before:rounded-none after:rounded-none",
    icon: "size-[100px] rounded-none bg-primary text-white group-hover/play:bg-white group-hover/play:text-primary max-lg:size-[70px]",
    glyph: "size-5",
  },
  "square-lg": {
    root: "before:rounded-none after:rounded-none",
    icon: "size-[120px] rounded-none bg-primary text-white group-hover/play:bg-white group-hover/play:text-primary max-lg:size-[70px]",
    glyph: "size-6",
  },
  "square-static": {
    root: "before:rounded-none after:rounded-none",
    icon: "size-[100px] rounded-none bg-primary text-white max-xl:size-[70px]",
    glyph: "size-6 max-xl:size-5",
  },
} as const;

type VideoPopupButtonProps = {
  src: string;
  title: string;
  variant?: keyof typeof variants;
  className?: string;
};

export function VideoPopupButton({
  src,
  title,
  variant = "round",
  className,
}: VideoPopupButtonProps) {
  const style = variants[variant];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Putar video: ${title}`}
          className={cn(
            "group/play relative z-1 inline-block before:absolute before:inset-0 before:-z-1 before:animate-ripple before:bg-white before:transition-colors before:duration-400 before:content-[''] after:absolute after:inset-0 after:-z-1 after:animate-ripple after:bg-white after:transition-colors after:duration-400 after:content-[''] after:[animation-delay:2s] hover:before:bg-primary hover:after:bg-primary",
            style.root,
            className,
          )}
        >
          <span
            className={cn(
              "relative z-1 inline-flex items-center justify-center transition-all duration-400",
              style.icon,
            )}
          >
            <Play aria-hidden="true" className={cn("fill-current", style.glyph)} />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="gap-0 overflow-hidden bg-black p-0 sm:max-w-[min(960px,calc(100%-2rem))]">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">
          Pemutar video dalam jendela dialog. Tekan Esc untuk menutup.
        </DialogDescription>
        <div className="aspect-video w-full">
          <iframe
            src={`${src}?autoplay=1&rel=0`}
            title={title}
            className="size-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STICKY_OFFSET = 500;

export function StickyHeader({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > STICKY_OFFSET);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "transition-all duration-400 ease-in-out",
        sticky &&
          "animate-sticky-in fixed inset-x-0 top-0 z-[999] w-full bg-title shadow-[0_0_10px_0_rgba(0,0,0,0.07)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

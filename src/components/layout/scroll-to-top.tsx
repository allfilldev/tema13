"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const SHOW_OFFSET = 50;

export function ScrollToTop() {
  const pathRef = useRef<SVGPathElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length} ${length}`;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      path.style.strokeDashoffset = String(length - progress * length);
      setVisible(window.scrollY > SHOW_OFFSET);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed right-[30px] bottom-[30px] z-[10000] size-[50px] rounded-full text-primary transition-all duration-300 ease-linear",
        visible
          ? "visible translate-y-0"
          : "invisible translate-y-[45px]",
      )}
    >
      <svg
        viewBox="-1 -1 102 102"
        width="100%"
        height="100%"
        aria-hidden
        className="rounded-full bg-white"
      >
        <path
          ref={pathRef}
          d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
          fill="none"
          stroke="currentColor"
          strokeWidth={20}
          className="transition-[stroke-dashoffset] duration-[10ms] ease-linear"
        />
      </svg>
      <span
        aria-hidden
        className="absolute inset-0 z-[1] flex items-center justify-center rounded-full border-2 border-primary"
      >
        <ArrowUp className="size-5" />
      </span>
    </button>
  );
}

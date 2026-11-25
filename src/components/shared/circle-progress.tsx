"use client";

import { useEffect, useRef } from "react";
import { CounterNumber } from "@/components/shared/counter-number";
import { cn } from "@/lib/utils";

const SIZE = 90;
const STROKE = 4;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type CircleProgressProps = {
  value: number;
  label: string;
  className?: string;
};

export function CircleProgress({ value, label, className }: CircleProgressProps) {
  const arcRef = useRef<SVGCircleElement>(null);
  const finalOffset = CIRCUMFERENCE * (1 - value / 100);

  useEffect(() => {
    const arc = arcRef.current;
    if (!arc) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    arc.style.transition = "none";
    arc.style.strokeDashoffset = String(CIRCUMFERENCE);

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        arc.getBoundingClientRect();
        arc.style.transition = "stroke-dashoffset 1s ease-out";
        arc.style.strokeDashoffset = String(finalOffset);
      },
      { threshold: 0.2 },
    );
    observer.observe(arc);

    return () => {
      observer.disconnect();
      arc.style.transition = "";
      arc.style.strokeDashoffset = String(finalOffset);
    };
  }, [finalOffset]);

  return (
    <div
      role="img"
      aria-label={`${label}: ${value}%`}
      className={cn("relative inline-block shrink-0", className)}
      style={{ width: SIZE, height: SIZE }}
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width={SIZE}
        height={SIZE}
        aria-hidden="true"
        className="-rotate-90 -scale-y-100"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          className="stroke-smoke-2"
        />
        <circle
          ref={arcRef}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={finalOffset}
          className="stroke-primary"
        />
      </svg>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center font-heading text-2xl leading-none font-bold text-title"
      >
        <CounterNumber value={value} />%
      </span>
    </div>
  );
}

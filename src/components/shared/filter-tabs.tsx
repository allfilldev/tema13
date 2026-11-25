"use client";

import { cn } from "@/lib/utils";

export type FilterTabItem = { value: string; label: string };

type FilterTabsProps = {
  items: readonly FilterTabItem[];
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  className?: string;
};

export function FilterTabs({ items, value, onValueChange, label, className }: FilterTabsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex gap-[30px] max-md:inline-block", className)}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "mb-5 border-0 px-[19px] py-0.5 font-heading text-lg font-bold max-sm:text-base",
              active ? "bg-primary text-white" : "bg-transparent text-title hover:text-primary",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

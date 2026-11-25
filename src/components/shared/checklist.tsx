import { CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type ChecklistProps = {
  items: readonly string[];
  className?: string;
};

export function Checklist({ items, className }: ChecklistProps) {
  return (
    <ul className={cn("m-0 list-none p-0 text-left", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="mb-2.5 flex font-heading text-base font-semibold text-title last:mb-0"
        >
          <CircleCheck
            aria-hidden="true"
            className="mt-1 mr-2.5 size-5 shrink-0 fill-primary stroke-white"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

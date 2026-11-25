"use client";

import { Eye, EyeOff } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type FaqAccordionProps = {
  items: readonly { tanya: string; jawab: string }[];
  className?: string;
};

export function FaqAccordion({ items, className }: FaqAccordionProps) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="faq-0"
      className={cn("gap-0", className)}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.tanya}
          value={`faq-${index}`}
          className="mb-3 overflow-hidden rounded-[4px] border-0 not-last:border-b-0 last:mb-0"
        >
          <AccordionTrigger className="group/faq min-h-[60px] items-center gap-2.5 rounded-none border-0 bg-smoke py-3 pr-[60px] pl-[30px] font-heading text-[18px] leading-[1.4] font-bold text-title hover:no-underline focus-visible:ring-0 aria-expanded:bg-title aria-expanded:text-white **:data-[slot=accordion-trigger-icon]:hidden!">
            <span className="text-primary">{String(index + 1).padStart(2, "0")}.</span>
            <span className="flex-1">{item.tanya}</span>
            <EyeOff
              aria-hidden="true"
              className="absolute top-1/2 right-[30px] size-[18px] -translate-y-1/2 text-title group-aria-expanded/faq:hidden"
            />
            <Eye
              aria-hidden="true"
              className="absolute top-1/2 right-[30px] hidden size-[18px] -translate-y-1/2 text-primary group-aria-expanded/faq:block"
            />
          </AccordionTrigger>
          <AccordionContent className="bg-title px-[30px] pt-[23px] pb-[30px] text-base text-smoke">
            <p className="relative -mb-[0.48em] after:absolute after:-top-5 after:left-0 after:h-px after:w-full after:bg-white/10 after:content-['']">
              {item.jawab}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

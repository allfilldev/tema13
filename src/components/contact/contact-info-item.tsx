import type { LucideIcon } from "lucide-react";

export type ContactInfoLine = { label: string; href?: string };

type ContactInfoItemProps = {
  icon: LucideIcon;
  title: string;
  lines: readonly ContactInfoLine[];
};

export function ContactInfoItem({ icon: Icon, title, lines }: ContactInfoItemProps) {
  return (
    <div className="flex gap-5">
      <div className="flex size-[60px] flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon aria-hidden="true" className="size-[26px]" />
      </div>
      <div>
        <h3 className="mb-[5px] text-xl leading-normal font-bold max-xl:text-base">
          {title}
        </h3>
        <div>
          {lines.map((line) =>
            line.href ? (
              <a key={line.label} href={line.href} className="block text-foreground hover:text-primary">
                {line.label}
              </a>
            ) : (
              <span key={line.label} className="block">
                {line.label}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

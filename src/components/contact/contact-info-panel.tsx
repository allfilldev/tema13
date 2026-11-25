import { SocialLinks } from "@/components/shared/social-links";
import {
  ContactInfoItem,
  type ContactInfoLine,
} from "@/components/contact/contact-info-item";
import type { LucideIcon } from "lucide-react";

export type ContactInfoEntry = {
  icon: LucideIcon;
  title: string;
  lines: readonly ContactInfoLine[];
};

type ContactInfoPanelProps = {
  title: string;
  items: readonly ContactInfoEntry[];
  socialTitle: string;
};

export function ContactInfoPanel({ title, items, socialTitle }: ContactInfoPanelProps) {
  return (
    <div className="h-full bg-smoke p-[50px] max-md:p-10 max-sm:px-5">
      <h2 className="mb-[30px] text-[30px] max-md:text-[26px]">{title}</h2>
      <div className="flex flex-col gap-[30px]">
        {items.map((item) => (
          <ContactInfoItem key={item.title} icon={item.icon} title={item.title} lines={item.lines} />
        ))}
      </div>
      <h3 className="mt-[30px] mb-[15px] border-t border-title/10 pt-[30px] text-xl font-bold max-xl:text-base">
        {socialTitle}
      </h3>
      <SocialLinks variant="white" />
    </div>
  );
}

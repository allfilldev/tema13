import { CalendarDays, User } from "lucide-react";
import { formatTanggal } from "@/content/berita";
import { cn } from "@/lib/utils";

type PostMetaProps = {
  penulis: string;
  tanggal: string;
  className?: string;
};

const itemClass =
  "mr-[25px] inline-block font-heading text-base font-semibold text-foreground last:mr-0";
const iconClass = "mr-2.5 inline size-4 -translate-y-px text-primary";

export function PostMeta({ penulis, tanggal, className }: PostMetaProps) {
  return (
    <div className={cn("block", className)}>
      <span className={itemClass}>
        <User aria-hidden="true" className={iconClass} />
        {penulis}
      </span>
      <span className={itemClass}>
        <CalendarDays aria-hidden="true" className={iconClass} />
        <time dateTime={tanggal}>{formatTanggal(tanggal)}</time>
      </span>
    </div>
  );
}

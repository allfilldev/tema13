import { FileText, FileType } from "lucide-react";
import { SidebarWidget } from "@/components/shared/sidebar-widget";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type DokumenUnduhan = {
  label: string;
  href: string;
  jenis: "pdf" | "doc";
};

type ServiceDownloadWidgetProps = {
  title: string;
  dokumen: readonly DokumenUnduhan[];
};

export function ServiceDownloadWidget({ title, dokumen }: ServiceDownloadWidgetProps) {
  if (dokumen.length === 0) return null;

  return (
    <SidebarWidget title={title}>
      <div className="flex flex-col gap-2.5">
        {dokumen.map((item, index) => {
          const Icon = item.jenis === "pdf" ? FileText : FileType;
          return (
            <Button
              key={item.href}
              asChild
              variant={index === 0 ? "theme" : "white"}
              size="th"
              className="w-full justify-start text-left font-heading max-xl:text-sm"
            >
              <a href={item.href} download>
                {item.label}
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "ml-auto! box-content size-4 border-l pl-[30px] max-xl:pl-[15px]",
                    index === 0
                      ? "border-white/30"
                      : "border-title/30 group-hover/button:border-white/30",
                  )}
                />
              </a>
            </Button>
          );
        })}
      </div>
    </SidebarWidget>
  );
}

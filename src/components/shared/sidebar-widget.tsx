import { WidgetTitle } from "@/components/shared/widget-title";
import { cn } from "@/lib/utils";

type SidebarWidgetProps = {
  title?: React.ReactNode;
  className?: string;
  compact?: boolean;
  children: React.ReactNode;
};

export function SidebarWidget({ title, className, compact, children }: SidebarWidgetProps) {
  return (
    <section
      className={cn(
        "relative mb-10 bg-smoke p-10 max-xl:p-[30px] max-lg:p-10",
        compact && "max-md:px-5 max-md:py-[35px]",
        className,
      )}
    >
      {title ? (
        <WidgetTitle className="mt-[-0.12em] mb-7 max-w-none text-title max-xl:mb-6 max-xl:text-[22px]">
          {title}
        </WidgetTitle>
      ) : null}
      {children}
    </section>
  );
}

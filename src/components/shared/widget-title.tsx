import { cn } from "@/lib/utils";

export function WidgetTitle({
  className,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "relative mt-[0.15em] mb-[35px] max-w-[270px] font-heading text-2xl leading-none font-bold text-white",
        className,
      )}
      {...props}
    />
  );
}

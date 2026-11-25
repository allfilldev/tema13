import { cn } from "@/lib/utils";

export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] min-[1300px]:max-w-[1274px] min-[1400px]:max-w-[1314px]",
        className,
      )}
      {...props}
    />
  );
}

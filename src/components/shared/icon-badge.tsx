import { cn } from "@/lib/utils";

const sizes = {
  md: "size-20 border-4 after:-top-1.5 after:-left-1.5 after:size-20",
  lg: "size-[100px] border-[5px] after:-top-2 after:-left-2 after:size-[100px]",
} as const;

type IconBadgeProps = React.ComponentProps<"div"> & {
  size?: keyof typeof sizes;
};

export function IconBadge({ size = "md", className, ...props }: IconBadgeProps) {
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full border-white bg-primary transition-all duration-400 after:absolute after:-z-1 after:rounded-full after:border-[3px] after:border-dashed after:border-primary after:transition-all after:duration-400 after:content-['']",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

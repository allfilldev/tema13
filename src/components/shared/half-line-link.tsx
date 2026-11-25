import Link from "next/link";
import { cn } from "@/lib/utils";

type HalfLineLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export function HalfLineLink({ className, children, ...props }: HalfLineLinkProps) {
  return (
    <Link
      className={cn(
        "relative mb-[-1px] inline-block pb-1 font-heading text-sm leading-[0.8] font-bold text-title uppercase before:absolute before:-bottom-[3px] before:left-0 before:h-px before:w-5 before:bg-title before:transition-all before:duration-400 before:content-[''] hover:text-primary hover:before:w-full hover:before:bg-primary",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

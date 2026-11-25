import { cn } from "@/lib/utils";

type SectionTitleProps = {
  subtitle?: string;
  title: React.ReactNode;
  tone?: "default" | "light";
  subtitleStyle?: "solid" | "outline";
  align?: "start" | "center";
  className?: string;
  titleClassName?: string;
  children?: React.ReactNode;
};

export function SectionTitle({
  subtitle,
  title,
  tone = "default",
  subtitleStyle = "solid",
  align = "start",
  className,
  titleClassName,
  children,
}: SectionTitleProps) {
  const light = tone === "light";
  return (
    <div
      className={cn(
        "relative z-2 mb-12 max-lg:mb-[38px]",
        align === "center" && "text-center",
        className,
      )}
    >
      {subtitle ? (
        <span
          className={cn(
            "relative mb-[23px] inline-block rounded-[17px] py-[3px] pr-[15px] pl-7 font-heading text-sm font-bold uppercase text-primary after:absolute after:top-1/2 after:left-[15px] after:size-2 after:-translate-y-1/2 after:rounded-full after:bg-primary after:content-['']",
            subtitleStyle === "solid"
              ? "bg-primary/10"
              : "border border-primary/75 bg-transparent py-0.5",
            light && "bg-primary/20 text-white",
          )}
        >
          {subtitle}
        </span>
      ) : null}
      <h2
        className={cn(
          "-mt-[0.23em] mb-[15px] text-[45px] leading-[1.227] font-extrabold max-xl:text-[40px] max-md:text-[34px] max-sm:text-[30px]",
          light && "text-white",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

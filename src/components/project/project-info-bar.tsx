import { cn } from "@/lib/utils";

export type ProjectInfoItem = { label: string; value: string };

type ProjectInfoBarProps = {
  items: readonly ProjectInfoItem[];
  className?: string;
};

export function ProjectInfoBar({ items, className }: ProjectInfoBarProps) {
  return (
    <dl
      className={cn(
        "relative z-[3] m-0 mt-10 flex justify-between bg-white p-0 xl:absolute xl:bottom-[30px] xl:left-[30px] xl:mt-0 xl:w-5/6 xl:px-[50px] xl:py-10 max-md:block",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="border-l border-dashed border-title/30 pl-[50px] first:border-l-0 first:pl-0 max-lg:border-l-0 max-lg:pl-0 max-md:mr-5 max-md:mb-5 max-md:inline-block"
        >
          <dt className="mb-[5px] font-heading text-xl leading-normal font-bold text-title max-xl:text-base">
            {item.label}
          </dt>
          <dd className="m-0">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

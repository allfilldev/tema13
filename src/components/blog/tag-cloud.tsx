import Link from "next/link";

export type TagItem = { label: string; href: string };

type TagCloudProps = {
  items: readonly TagItem[];
};

const tagClass =
  "mr-[5px] mb-2.5 inline-block rounded-[2px] border border-title/20 bg-transparent px-[17px] py-3 font-sans text-sm leading-none font-medium text-foreground capitalize hover:border-primary hover:bg-primary hover:text-white max-lg:px-[18px] max-lg:py-[10.5px]";

export function TagCloud({ items }: TagCloudProps) {
  return (
    <div className="-mr-2.5 -mb-2.5">
      {items.map((item) => (
        <Link key={item.label} href={item.href} className={tagClass}>
          {item.label}
        </Link>
      ))}
    </div>
  );
}

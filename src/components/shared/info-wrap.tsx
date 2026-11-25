import { cn } from "@/lib/utils";

type InfoWrapProps = {
  text?: string;
  links?: { href: string; label: string }[];
  className?: string;
};

export function InfoWrap({ text, links, className }: InfoWrapProps) {
  return (
    <div className={cn("mb-[21px] last:-mb-[5px]", className)}>
      {text ? (
        <p className="-mt-[0.45em] mb-0 block font-medium text-light">
          {text}
        </p>
      ) : null}
      {links?.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="block font-medium text-light hover:text-primary"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

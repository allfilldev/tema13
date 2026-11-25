import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PostMeta } from "@/components/blog/post-meta";
import { HalfLineLink } from "@/components/shared/half-line-link";
import { Button } from "@/components/ui/button";
import type { Gambar } from "@/content/tipe";
import { cn } from "@/lib/utils";

type PostCardProps = {
  judul: string;
  href: string;
  penulis: string;
  tanggal: string;
  gambar: Gambar;
  teksTombol: string;
  variant?: "overlap" | "list";
  ringkasan?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function PostCard({
  judul,
  href,
  penulis,
  tanggal,
  gambar,
  teksTombol,
  variant = "overlap",
  ringkasan,
  priority,
  sizes,
  className,
}: PostCardProps) {
  if (variant === "list") {
    return (
      <article
        className={cn(
          "relative mb-10 overflow-hidden border border-title/10 min-[1300px]:mr-4",
          className,
        )}
      >
        <Link href={href} className="relative block overflow-hidden bg-smoke">
          <Image
            src={gambar.src}
            alt={gambar.alt}
            width={gambar.lebar}
            height={gambar.tinggi}
            priority={priority}
            sizes={sizes}
            className="h-auto w-full"
          />
        </Link>
        <div className="relative p-10 max-2xl:px-[30px] max-md:px-5 max-md:py-[30px]">
          <PostMeta penulis={penulis} tanggal={tanggal} className="-mt-[0.35em] mb-2.5" />
          <h2 className="mb-[15px] text-[30px] leading-[1.4] font-bold max-2xl:text-[28px] max-md:text-2xl max-md:leading-[1.3]">
            <Link href={href} className="text-inherit hover:text-primary">
              {judul}
            </Link>
          </h2>
          {ringkasan ? <p className="mb-[27px] max-md:mb-[22px]">{ringkasan}</p> : null}
          <Button asChild variant="theme" size="th">
            <Link href={href}>
              {teksTombol}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className={cn("group/post flex h-full flex-col transition-all duration-400", className)}>
      <div className="relative mb-[-120px] overflow-hidden max-lg:mb-0">
        <Image
          src={gambar.src}
          alt={gambar.alt}
          width={gambar.lebar}
          height={gambar.tinggi}
          priority={priority}
          sizes={sizes}
          className="h-auto w-full transition-transform duration-400 ease-in-out group-hover/post:scale-[1.08]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-black/60 opacity-0 transition-opacity duration-400 group-hover/post:opacity-100"
        />
      </div>
      <div className="relative z-1 mx-[30px] flex flex-1 flex-col bg-white px-[30px] py-[25px] shadow-[0_10px_30px_rgb(0_0_0/0.08)] max-lg:mx-0 max-lg:shadow-[0_10px_10px_rgb(0_0_0/0.08)]">
        <PostMeta penulis={penulis} tanggal={tanggal} className="mb-[18px]" />
        <h3 className="mt-[-0.34em] mb-[18px] flex-1 border-b border-title/10 pb-5 text-[24px] leading-[1.417] font-bold max-xl:text-[20px]">
          <Link
            href={href}
            className="bg-linear-to-l from-primary to-primary bg-[length:0_2px] bg-left-bottom bg-no-repeat text-inherit hover:bg-[length:100%_2px] hover:text-primary"
          >
            {judul}
          </Link>
        </h3>
        <HalfLineLink href={href}>{teksTombol}</HalfLineLink>
      </div>
    </article>
  );
}

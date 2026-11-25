import Image from "next/image";
import Link from "next/link";
import type { FooterPost } from "@/components/layout/site-footer";

export function FooterPostItem({ post }: { post: FooterPost }) {
  return (
    <div className="group -mt-[0.3em] mb-5 flex max-w-[300px] items-center last:mb-0">
      <Link
        href={post.href}
        tabIndex={-1}
        aria-hidden
        className="mr-[15px] block w-20 shrink-0 overflow-hidden"
      >
        <Image
          src={post.image}
          alt={post.alt}
          width={80}
          height={80}
          className="w-full transition-transform duration-400 ease-in-out group-hover:scale-110"
        />
      </Link>
      <div>
        <div className="mb-[5px]">
          <Link
            href="/berita"
            className="font-heading text-sm leading-[1.2] font-bold text-light capitalize hover:text-primary"
          >
            {post.date}
          </Link>
        </div>
        <h4 className="m-0 font-heading text-base leading-[26px] font-bold text-white capitalize">
          <Link href={post.href} className="text-inherit hover:text-primary">
            {post.title}
          </Link>
        </h4>
      </div>
    </div>
  );
}

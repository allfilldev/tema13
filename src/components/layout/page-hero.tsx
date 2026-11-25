import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";

export type PageHeroTrailItem = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  trail?: PageHeroTrailItem[];
  image?: string;
};

export function PageHero({
  title,
  trail = [{ label: title }],
  image = "/img/breadcumb/breadcrumb-bg.png",
}: PageHeroProps) {
  const items: PageHeroTrailItem[] = [{ label: "Beranda", href: "/" }, ...trail];

  return (
    <div className="relative z-[2] overflow-hidden bg-smoke-2 pt-[calc(100px+140px)] pb-[140px] text-center max-lg:pt-[calc(80px+120px)] max-lg:pb-[120px] max-md:pt-[calc(80px+100px)] max-md:pb-[100px] min-[1200px]:pt-[calc(110px+150px)] min-[1200px]:pb-[150px]">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden className="absolute inset-0 bg-black opacity-80" />

      <Container className="relative z-[1]">
        <h1 className="-my-[0.18em] font-heading text-[60px] leading-[1.1] font-extrabold text-white max-md:text-[50px] max-sm:text-[34px]">
          {title}
        </h1>
        <nav aria-label="Breadcrumb">
          <ol className="relative m-0 mt-5 -mb-[0.5em] max-w-full list-none p-0 min-[1200px]:mt-[19px]">
            {items.map((item, index) => {
              const last = index === items.length - 1;
              return (
                <li
                  key={`${item.label}-${index}`}
                  aria-current={last ? "page" : undefined}
                  className="relative mr-[3px] inline-block pr-[5px] text-base font-bold text-primary after:relative after:ml-2.5 after:content-['/'] last:mr-0 last:pr-0 last:after:hidden min-[1200px]:text-lg"
                >
                  {item.href && !last ? (
                    <Link
                      href={item.href}
                      className="font-bold break-words whitespace-normal text-white hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </Container>
    </div>
  );
}

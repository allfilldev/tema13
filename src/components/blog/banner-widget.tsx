import Link from "next/link";
import { Button } from "@/components/ui/button";

type BannerWidgetProps = {
  title: string;
  text: string;
  phoneLabel: string;
  phoneHref: string;
  buttonLabel: string;
  buttonHref: string;
  image?: string;
};

export function BannerWidget({
  title,
  text,
  phoneLabel,
  phoneHref,
  buttonLabel,
  buttonHref,
  image = "/img/widget/widget_banner.png",
}: BannerWidgetProps) {
  const lines = title.split("\n");

  return (
    <section
      className="relative mb-10 overflow-hidden bg-title bg-cover bg-center px-20 py-[50px] text-center max-[1200px]:px-10 max-xl:px-[30px] max-xl:pt-[30px] max-xl:pb-10 max-md:px-5 max-md:py-[35px]"
      style={{ backgroundImage: `url(${image})` }}
    >
      <span aria-hidden="true" className="absolute inset-0 bg-title/90" />
      <div className="relative">
        <h4 className="mb-[30px] border-b border-white/10 pb-[30px] text-2xl leading-[34px] font-bold text-white max-xl:text-[22px]">
          {lines.map((line, index) => (
            <span key={line}>
              {index > 0 ? <br /> : null}
              {line}
            </span>
          ))}
        </h4>
        <p className="mb-[5px] text-light">{text}</p>
        <h4 className="mb-0 text-2xl">
          <a href={phoneHref} className="block font-medium text-white hover:text-primary">
            {phoneLabel}
          </a>
        </h4>
        <Button asChild variant="theme-white" size="th" className="mt-[30px]">
          <Link href={buttonHref}>{buttonLabel}</Link>
        </Button>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import type { AjakanHubungiData } from "@/content/beranda";

type CtaBannerSectionProps = {
  data: AjakanHubungiData;
  telepon: string;
  teleponHref: string;
  email: string;
  emailHref: string;
};

export function CtaBannerSection({
  data,
  telepon,
  teleponHref,
  email,
  emailHref,
}: CtaBannerSectionProps) {
  return (
    <Container>
      <div className="relative z-3 mt-[-100px] translate-y-1/2 bg-primary bg-[url('/img/bg/cta_bg_4.png')] bg-cover bg-center bg-no-repeat p-10 max-lg:text-center">
        <div className="flex flex-col items-center gap-y-6 lg:flex-row lg:justify-between">
          <a
            href={teleponHref}
            aria-label={`Telepon ${telepon}`}
            className="relative z-1 inline-flex size-20 items-center justify-center rounded-full bg-white before:absolute before:inset-0 before:-z-1 before:animate-ripple before:rounded-full before:bg-white before:content-[''] after:absolute after:inset-0 after:-z-1 after:animate-ripple after:rounded-full after:bg-white after:content-[''] after:[animation-delay:2s] lg:order-2"
          >
            <Image
              src={data.ikon.src}
              alt={data.ikon.alt}
              width={data.ikon.lebar}
              height={data.ikon.tinggi}
            />
          </a>
          <div className="lg:order-1">
            <h3 className="mb-1 text-[32px] leading-[1.2] font-semibold max-sm:text-[28px]">
              <a href={teleponHref} className="text-white">
                {telepon}
              </a>
            </h3>
            <h5 className="mb-0 text-[20px] leading-[1.3] font-medium">
              <a href={emailHref} className="text-white">
                {email}
              </a>
            </h5>
          </div>
          <div className="flex justify-center lg:order-3">
            <Button asChild variant="white" size="th">
              <Link href={data.tombol.href}>
                {data.tombol.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}

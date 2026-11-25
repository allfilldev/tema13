import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Button } from "@/components/ui/button";
import type { AjakanTentangData } from "@/content/tentang";

type CtaContactSectionProps = {
  data: AjakanTentangData;
  telepon: string;
  teleponHref: string;
};

export function CtaContactSection({ data, telepon, teleponHref }: CtaContactSectionProps) {
  return (
    <section className="space-section relative isolate overflow-hidden bg-[url('/img/bg/cta_bg_5.png')] bg-cover bg-fixed bg-center bg-no-repeat text-center before:absolute before:inset-0 before:-z-1 before:bg-black/80 before:content-[''] lg:text-left">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <div className="basis-full lg:basis-[calc(50%-12px)]">
            <SectionTitle
              subtitle={data.subjudul}
              title={data.judul}
              tone="light"
              className="mb-0 max-lg:mb-0"
              titleClassName="-mb-[0.25em] text-[60px] leading-[70px] max-xl:text-[50px] max-xl:leading-normal max-lg:text-[40px] max-sm:text-[30px]"
            />
          </div>
          <div className="mt-12 lg:mt-0">
            <div className="bg-white px-[98px] py-[30px] text-center max-sm:px-[30px]">
              <h6 className="mb-[5px] text-base font-semibold">{data.label}</h6>
              <h3 className="mb-5 text-[30px] font-semibold">
                <a href={teleponHref} className="text-title hover:text-primary">
                  {telepon}
                </a>
              </h3>
              <Button asChild variant="theme" size="th">
                <Link href={data.tombol.href}>
                  {data.tombol.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
      <div aria-hidden="true" className="absolute right-0 bottom-0 -z-1 max-xl:hidden">
        <Image src="/img/shape/cta-6-shape.png" alt="" width={1049} height={404} />
      </div>
    </section>
  );
}

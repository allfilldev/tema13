import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { CounterNumber } from "@/components/shared/counter-number";
import { SectionTitle } from "@/components/shared/section-title";
import { SkillBar } from "@/components/shared/skill-bar";
import { Button } from "@/components/ui/button";
import type { MengapaKamiData } from "@/content/beranda";

type WhyUsSectionProps = {
  data: MengapaKamiData;
};

export function WhyUsSection({ data }: WhyUsSectionProps) {
  const { gambar, bentuk, ulasan } = data;

  return (
    <section className="space-section">
      <Container>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="relative z-2 col-span-12 h-full max-lg:mb-10 lg:col-span-6 xl:col-span-7">
            <div
              aria-hidden="true"
              className="absolute -top-[63px] -left-[125px] -z-1 hidden animate-spin-slow xl:block"
            >
              <Image src={bentuk.src} alt="" width={bentuk.lebar} height={bentuk.tinggi} />
            </div>
            <Image
              src={gambar.src}
              alt={gambar.alt}
              width={gambar.lebar}
              height={gambar.tinggi}
              sizes="(min-width: 1200px) 680px, (min-width: 992px) 50vw, 100vw"
              className="relative h-full max-w-full object-cover"
            />
          </div>
          <div className="col-span-12 lg:col-span-6 xl:col-span-5">
            <SectionTitle
              subtitle={data.subjudul}
              title={data.judul}
              className="mb-[30px] max-lg:mb-[30px]"
            />
            <p className="-mt-[0.65rem] mb-[30px]">{data.paragraf}</p>
            <div className="bg-[url('/img/bg/wcu-skill-wrap-bg.png')] bg-cover bg-center bg-no-repeat px-[30px] pt-[37px] pb-[35px]">
              {data.keterampilan.map((item) => (
                <SkillBar
                  key={item.label}
                  label={item.label}
                  value={item.nilai}
                  className="mb-[44px] last:mb-0"
                />
              ))}
            </div>
            <div className="mt-[50px] flex flex-wrap items-center gap-x-[35px] gap-y-5">
              <Button asChild variant="theme" size="th">
                <Link href={data.tombol.href}>
                  {data.tombol.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <div className="inline-flex items-center gap-5">
                <Image
                  src={ulasan.gambar.src}
                  alt={ulasan.gambar.alt}
                  width={ulasan.gambar.lebar}
                  height={ulasan.gambar.tinggi}
                />
                <div className="font-heading text-2xl font-bold text-title">
                  <CounterNumber value={ulasan.nilai} />
                  {ulasan.akhiran}
                  <h6 className="mt-[5px] mb-0 text-base font-medium">{ulasan.label}</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

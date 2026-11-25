import Image from "next/image";
import { ServiceGridCard } from "@/components/cards/service-grid-card";
import { Container } from "@/components/shared/container";
import { CounterNumber } from "@/components/shared/counter-number";
import { SectionTitle } from "@/components/shared/section-title";
import type { LayananUnggulanData } from "@/content/beranda";
import type { Layanan } from "@/content/layanan";
import { cn } from "@/lib/utils";

type ServiceShowcaseSectionProps = {
  data: LayananUnggulanData;
  items: Layanan[];
};

function borderClass(index: number, total: number) {
  return cn(
    "border-title/10",
    index >= total - 2 ? "border-t" : "max-md:border-t",
    index % 2 === 0 && "border-r",
    index < total - 4 && "border-l",
  );
}

export function ServiceShowcaseSection({ data, items }: ServiceShowcaseSectionProps) {
  const { penghitung, gambar } = data;

  return (
    <section className="space-section-bottom bg-title bg-[url('/img/bg/service-bg-5.png')] bg-cover bg-left bg-no-repeat">
      <div className="space-section-top relative">
        <div className="absolute top-0 right-0 z-1 h-full w-1/2 max-xl:relative max-xl:mb-[60px] max-xl:h-[500px] max-xl:w-auto max-lg:mx-[50px] max-sm:mx-0">
          <Image
            src={gambar.src}
            alt={gambar.alt}
            fill
            sizes="(min-width: 1200px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <Container>
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 xl:col-span-6">
              <SectionTitle
                subtitle={data.subjudul}
                title={data.judul}
                tone="light"
                className="max-xl:text-center"
              />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-x-6">
            <div className="relative col-span-12 xl:col-span-8">
              <div className="relative grid grid-cols-1 md:grid-cols-2 after:absolute after:top-1/2 after:left-1/2 after:z-1 after:size-2.5 after:-translate-x-1/2 after:-translate-y-1/2 after:bg-primary after:content-['']">
                {items.map((layanan, index) => (
                  <ServiceGridCard
                    key={layanan.slug}
                    judul={layanan.judul}
                    ringkasan={layanan.ringkasan}
                    href={`/layanan/${layanan.slug}`}
                    ikon={layanan.ikonBeranda ?? layanan.ikon}
                    teksTombol={data.teksTombol}
                    className={borderClass(index, items.length)}
                  />
                ))}
              </div>
              <div className="absolute right-0 bottom-0 z-1 inline-flex translate-x-[calc(100%-12px)] items-center border-l border-white bg-primary p-10 max-xl:hidden">
                <h3 className="mr-5 mb-0 text-[60px] font-extrabold text-white">
                  <span className="bg-[url('/img/icon/service_icon_4_5.svg')] bg-auto bg-center bg-no-repeat py-5">
                    <CounterNumber value={penghitung.nilai} />
                  </span>
                  {penghitung.akhiran}
                </h3>
                <h6 className="mb-0 text-[20px] leading-[30px] font-semibold text-white">
                  {penghitung.label.map((baris) => (
                    <span key={baris} className="block">
                      {baris}
                    </span>
                  ))}
                </h6>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

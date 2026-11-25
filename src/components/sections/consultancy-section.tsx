import Image from "next/image";
import { CircleProgress } from "@/components/shared/circle-progress";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import type { KonsultasiData } from "@/content/tentang";

type ConsultancySectionProps = {
  data: KonsultasiData;
};

export function ConsultancySection({ data }: ConsultancySectionProps) {
  const { gambar, gambarKecil } = data;

  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative max-lg:mb-[60px] lg:absolute lg:top-0 lg:left-0 lg:z-0 lg:h-full lg:w-1/2">
        <Image
          src={gambar.src}
          priority
          alt={gambar.alt}
          width={gambar.lebar}
          height={gambar.tinggi}
          sizes="(min-width: 992px) 50vw, 100vw"
          className="h-full w-full object-cover"
        />
        <div className="absolute right-0 bottom-0 z-3 animate-jump max-sm:hidden">
          <Image
            src={gambarKecil.src}
            alt={gambarKecil.alt}
            width={gambarKecil.lebar}
            height={gambarKecil.tinggi}
            sizes="350px"
            className="h-auto max-w-full"
          />
        </div>
      </div>
      <Container className="relative z-1">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8">
            <SectionTitle
              subtitle={data.subjudul}
              title={data.judul}
              className="space-section-bottom mb-0 max-lg:mb-0 max-lg:text-center lg:ml-6 xl:ml-0"
              titleClassName="-mb-[0.25em]"
            >
              <p className="mt-[30px] mb-10">{data.paragraf}</p>
              <div>
                {data.capaian.map((item) => (
                  <div
                    key={item.judul}
                    className="mb-[-0.5em] flex items-center gap-[30px] border-title/10 [&:not(:first-child)]:mt-[29px] [&:not(:first-child)]:border-t [&:not(:first-child)]:pt-[23px] max-lg:text-left"
                  >
                    <CircleProgress value={item.nilai} label={item.judul} />
                    <div>
                      <h3 className="mb-[15px] text-xl font-bold">{item.judul}</h3>
                      <p className="mb-0">{item.teks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionTitle>
          </div>
        </div>
      </Container>
    </section>
  );
}

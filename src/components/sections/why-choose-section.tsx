import Image from "next/image";
import { BenefitCard } from "@/components/cards/benefit-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Slider } from "@/components/shared/slider";
import { VideoPopupButton } from "@/components/shared/video-popup-button";
import type { AlasanMemilihData } from "@/content/halaman-layanan";

type WhyChooseSectionProps = {
  data: AlasanMemilihData;
  video: { src: string; judul: string };
};

export function WhyChooseSection({ data, video }: WhyChooseSectionProps) {
  const { gambar, bentuk } = data;

  return (
    <section className="relative z-2 overflow-hidden bg-smoke">
      <div
        aria-hidden="true"
        className="absolute top-[-20px] left-0 -z-1 animate-jump-reverse max-xl:hidden"
      >
        <Image src={bentuk.src} alt="" width={bentuk.lebar} height={bentuk.tinggi} />
      </div>
      <div className="space-section relative z-3">
        <div className="relative z-1 max-xl:mb-[60px] xl:absolute xl:top-0 xl:right-0 xl:h-full xl:w-1/2">
          <Image
            src={gambar.src}
            alt={gambar.alt}
            width={gambar.lebar}
            height={gambar.tinggi}
            sizes="(min-width: 1200px) 50vw, 100vw"
            className="h-full w-full object-cover max-xl:h-auto max-xl:max-h-[500px]"
          />
          <div className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-1/2">
            <VideoPopupButton src={video.src} title={video.judul} variant="square-lg" />
          </div>
        </div>
        <Container>
          <div className="grid grid-cols-12 gap-x-6">
            <div className="col-span-12 xl:col-span-6">
              <div className="min-[1400px]:mr-12 min-[1400px]:pr-6">
                <SectionTitle
                  subtitle={data.subjudul}
                  title={data.judul}
                  className="mb-10 max-lg:mb-10 max-lg:text-center"
                >
                  <p className="mt-[30px] mb-0 max-w-[720px]">{data.paragraf}</p>
                </SectionTitle>
              </div>
              <div className="relative z-1 -my-[15px] mr-[-120px] max-xl:-mr-[60px] max-lg:mr-0">
                <Slider
                  label="Keunggulan layanan Bangun Cipta"
                  contentClassName="-ml-6"
                  itemClassName="basis-full pl-6 sm:basis-1/2 xl:basis-1/3"
                >
                  {data.keunggulan.map((item) => (
                    <BenefitCard
                      key={item.judul}
                      judul={item.judul}
                      teks={item.teks}
                      ikon={item.ikon}
                      variant="compact"
                    />
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

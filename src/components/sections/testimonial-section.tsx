import Image from "next/image";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Slider } from "@/components/shared/slider";
import { SliderArrow } from "@/components/shared/slider-arrow";
import type { TestimoniBagianData } from "@/content/beranda";
import type { Testimoni } from "@/content/testimoni";

type TestimonialSectionProps = {
  data: TestimoniBagianData;
  items: Testimoni[];
};

const arrowClass =
  "absolute bottom-0 left-0 size-[60px] -translate-x-full rotate-90 rounded-none border-white/30 bg-primary text-white hover:border-primary hover:bg-transparent hover:text-primary max-xl:hidden";

export function TestimonialSection({ data, items }: TestimonialSectionProps) {
  const { gambar, gambarKiri, bentuk } = data;

  return (
    <section className="relative mb-[-70px] max-xl:mb-0 max-xl:bg-smoke">
      <div className="absolute top-0 right-0 z-2 h-full w-[49%] -translate-y-[70px] max-xl:hidden">
        <Image
          src={gambar.src}
          alt={gambar.alt}
          fill
          sizes="49vw"
          className="object-cover object-right"
        />
      </div>
      <Container>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 xl:col-span-5">
            <SectionTitle
              subtitle={data.subjudul}
              title={data.judul}
              className="space-section-top mb-0 max-lg:mb-0"
              titleClassName="-mb-[0.25em]"
            >
              <p className="mt-[30px]">{data.paragraf}</p>
              <div className="relative z-2 mt-10">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-[72px] -left-[90px] -z-1 hidden animate-spin-slow xl:block"
                >
                  <Image src={bentuk.src} alt="" width={bentuk.lebar} height={bentuk.tinggi} />
                </div>
                <Image
                  src={gambarKiri.src}
                  alt={gambarKiri.alt}
                  width={gambarKiri.lebar}
                  height={gambarKiri.tinggi}
                  className="h-auto max-w-full"
                />
              </div>
            </SectionTitle>
          </div>
          <div className="col-span-12 xl:col-span-6 xl:col-start-7">
            <Slider
              label="Testimoni klien"
              orientation="vertical"
              verticalQuery="(min-width: 992px)"
              visibleCount={3}
              initialHeight="h-[651px]"
              className="z-2 -translate-y-[70px] bg-smoke pt-[30px] pb-2.5 max-xl:translate-y-0 max-xl:bg-transparent max-xl:pt-[60px] max-xl:pb-[120px] max-lg:pb-20"
              controls={
                <>
                  <SliderArrow direction="prev" className={`${arrowClass} -translate-y-full`} />
                  <SliderArrow direction="next" className={arrowClass} />
                </>
              }
            >
              {items.map((item) => (
                <TestimonialCard
                  key={item.id}
                  nama={item.nama}
                  jabatan={item.jabatan}
                  kutipan={item.kutipan}
                  foto={item.foto}
                />
              ))}
            </Slider>
          </div>
        </div>
      </Container>
    </section>
  );
}

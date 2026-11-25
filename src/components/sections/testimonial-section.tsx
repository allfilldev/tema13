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
  const { gambarKiri, bentuk } = data;

  return (
    <section className="relative mb-[-70px] max-xl:mb-0 max-xl:bg-smoke">
      <Container>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 xl:col-span-5">
            <SectionTitle
              subtitle={data.subjudul}
              title={data.judul}
              className="space-section-top mb-0 max-lg:mb-0"
              titleClassName="-mb-[0.25em]"
            >
              <p className="mt-5">{data.paragraf}</p>
              <div className="relative z-2 mt-8">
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
              className="z-2 -translate-y-[70px] bg-smoke pt-5 pb-2.5 max-xl:translate-y-0 max-xl:bg-transparent max-xl:pt-10 max-xl:pb-20 max-lg:pb-14"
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

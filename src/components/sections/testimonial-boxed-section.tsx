import Image from "next/image";
import { TestimonialBoxCard } from "@/components/cards/testimonial-box-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Slider } from "@/components/shared/slider";
import { SliderDots } from "@/components/shared/slider-dots";
import type { Testimoni } from "@/content/testimoni";
import type { TestimoniTentangData } from "@/content/tentang";

type TestimonialBoxedSectionProps = {
  data: TestimoniTentangData;
  items: Testimoni[];
};

export function TestimonialBoxedSection({ data, items }: TestimonialBoxedSectionProps) {
  const { gambar } = data;

  return (
    <section className="space-section-bottom">
      <Container>
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 mb-12 lg:order-2 lg:col-span-7 lg:mb-0">
            <Image
              src={gambar.src}
              alt={gambar.alt}
              width={gambar.lebar}
              height={gambar.tinggi}
              sizes="(min-width: 992px) 58vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="col-span-12 lg:order-1 lg:col-span-5">
            <SectionTitle subtitle={data.subjudul} title={data.judul} subtitleStyle="outline" />
            <Slider
              label="Testimoni klien"
              className="lg:-mr-[125px]"
              controls={<SliderDots className="absolute top-24 right-[60px] max-xl:hidden" />}
            >
              {items.map((item) => (
                <TestimonialBoxCard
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

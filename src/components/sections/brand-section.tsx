import Image from "next/image";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Slider } from "@/components/shared/slider";
import type { MitraData } from "@/content/beranda";

type BrandSectionProps = {
  data: MitraData;
};

export function BrandSection({ data }: BrandSectionProps) {
  return (
    <section className="bg-title bg-[url('/img/bg/brand-bg1.png')] bg-cover bg-center bg-no-repeat py-20">
      <SectionTitle
        subtitle={data.subjudul}
        title={data.judul}
        align="center"
        className="mb-[30px] max-lg:mb-[30px]"
        titleClassName="text-white"
      />
      <Container>
        <Slider
          label="Logo mitra"
          contentClassName="-ml-6"
          itemClassName="basis-1/2 pl-6 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5"
        >
          {data.logo.map((logo) => (
            <div key={logo.id}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.lebar}
                height={logo.tinggi}
                className="h-auto max-w-full"
              />
            </div>
          ))}
        </Slider>
      </Container>
    </section>
  );
}

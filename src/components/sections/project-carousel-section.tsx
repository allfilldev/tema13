import { ProjectCard } from "@/components/cards/project-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Slider } from "@/components/shared/slider";
import type { ProyekBagianData } from "@/content/beranda";
import type { Proyek } from "@/content/proyek";

type ProjectCarouselSectionProps = {
  data: ProyekBagianData;
  items: Proyek[];
};

export function ProjectCarouselSection({ data, items }: ProjectCarouselSectionProps) {
  return (
    <section className="space-section-top mb-[30px] overflow-hidden">
      <Container>
        <SectionTitle subtitle={data.subjudul} title={data.judul} align="center" />
      </Container>
      <Slider
        label="Proyek terbaru"
        contentClassName="-ml-6"
        itemClassName="basis-full pl-6 md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
      >
        {items.map((proyek) => (
          <ProjectCard
            key={proyek.slug}
            judul={proyek.judul}
            href={`/proyek/${proyek.slug}`}
            gambar={proyek.gambar}
            sizes="(min-width: 1200px) 25vw, (min-width: 992px) 34vw, (min-width: 768px) 50vw, 100vw"
          />
        ))}
      </Slider>
    </section>
  );
}

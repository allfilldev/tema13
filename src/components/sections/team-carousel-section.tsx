import { TeamCard } from "@/components/cards/team-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Slider } from "@/components/shared/slider";
import type { AnggotaTim, TimBagianData } from "@/content/tim";

type TeamCarouselSectionProps = {
  data: TimBagianData;
  items: AnggotaTim[];
};

export function TeamCarouselSection({ data, items }: TeamCarouselSectionProps) {
  return (
    <section className="space-section overflow-hidden">
      <Container>
        <SectionTitle subtitle={data.subjudul} title={data.judul} align="center" />
        <Slider
          label="Anggota tim Bangun Cipta"
          contentClassName="-ml-6"
          itemClassName="basis-full pl-6 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
        >
          {items.map((anggota) => (
            <TeamCard key={anggota.slug} anggota={anggota} />
          ))}
        </Slider>
      </Container>
    </section>
  );
}

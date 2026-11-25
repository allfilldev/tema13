import { ServiceCard } from "@/components/cards/service-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import type { DaftarLayananData } from "@/content/halaman-layanan";
import type { Layanan } from "@/content/layanan";

type ServiceCardsSectionProps = {
  data: DaftarLayananData;
  items: Layanan[];
};

export function ServiceCardsSection({ data, items }: ServiceCardsSectionProps) {
  return (
    <section className="space-section">
      <Container>
        <SectionTitle subtitle={data.subjudul} title={data.judul} align="center" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((layanan) => (
            <ServiceCard
              key={layanan.slug}
              judul={layanan.judul}
              ringkasan={layanan.ringkasan}
              href={`/layanan/${layanan.slug}`}
              gambar={layanan.gambar}
              ikon={layanan.ikon}
              teksTombol={data.teksTombol}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

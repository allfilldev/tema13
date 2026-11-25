import { PriceCard } from "@/components/cards/price-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import type { PaketHargaData } from "@/content/halaman-layanan";

type PricingSectionProps = {
  data: PaketHargaData;
};

export function PricingSection({ data }: PricingSectionProps) {
  return (
    <section className="space-section">
      <Container>
        <SectionTitle
          subtitle={data.subjudul}
          title={data.judul}
          align="center"
          subtitleStyle="outline"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {data.paket.map((paket) => (
            <PriceCard
              key={paket.nama}
              paket={paket}
              teksPita={data.teksPita}
              teksTombol={data.teksTombol}
              href={data.tombolHref}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

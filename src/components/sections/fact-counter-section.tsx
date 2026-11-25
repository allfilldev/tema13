import { FactCounterCard } from "@/components/cards/fact-counter-card";
import { Container } from "@/components/shared/container";
import type { StatistikLatar } from "@/content/halaman-layanan";

type FactCounterSectionProps = {
  items: StatistikLatar[];
};

export function FactCounterSection({ items }: FactCounterSectionProps) {
  return (
    <section
      aria-label="Statistik Bangun Cipta"
      className="bg-title bg-[url('/img/bg/fact_bg_1.png')] bg-cover bg-center bg-no-repeat py-[60px]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:flex lg:justify-between">
          {items.map((item) => (
            <FactCounterCard
              key={item.label}
              ikon={item.ikon}
              nilai={item.nilai}
              label={item.label}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

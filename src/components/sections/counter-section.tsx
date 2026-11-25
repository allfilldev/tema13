import { CounterCard } from "@/components/cards/counter-card";
import { Container } from "@/components/shared/container";
import type { StatistikData } from "@/content/beranda";

type CounterSectionProps = {
  items: StatistikData[];
};

export function CounterSection({ items }: CounterSectionProps) {
  return (
    <section aria-label="Statistik Bangun Cipta">
      <Container>
        <div className="border-t border-title/15 py-12 max-xl:text-center">
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:flex xl:justify-between">
            {items.map((item) => (
              <div
                key={item.label}
                className="relative after:absolute after:top-0 after:-left-10 after:h-full after:w-px after:border after:border-dashed after:border-title/30 after:content-[''] first:after:hidden max-2xl:after:-left-[35px] max-xl:after:hidden"
              >
                <CounterCard ikon={item.ikon} nilai={item.nilai} label={item.label} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

import { HighlightCard } from "@/components/cards/highlight-card";
import { Container } from "@/components/shared/container";
import { Slider } from "@/components/shared/slider";
import type { KeunggulanPerusahaanData } from "@/content/tentang";

type AboutHighlightsSectionProps = {
  items: KeunggulanPerusahaanData[];
  href: string;
};

export function AboutHighlightsSection({ items, href }: AboutHighlightsSectionProps) {
  return (
    <section className="space-section">
      <Container>
        <Slider
          label="Keunggulan Bangun Cipta"
          contentClassName="-ml-6"
          itemClassName="basis-full pl-6 md:basis-1/2 lg:basis-1/3"
        >
          {items.map((item) => (
            <HighlightCard
              key={item.judul}
              judul={item.judul}
              teks={item.teks}
              ikon={item.ikon}
              href={href}
              className="h-full"
            />
          ))}
        </Slider>
      </Container>
    </section>
  );
}

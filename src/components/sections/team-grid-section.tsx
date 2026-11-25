import { TeamCard } from "@/components/cards/team-card";
import { Container } from "@/components/shared/container";
import type { AnggotaTim } from "@/content/tim";

type TeamGridSectionProps = {
  items: AnggotaTim[];
};

export function TeamGridSection({ items }: TeamGridSectionProps) {
  return (
    <section className="space-section">
      <Container>
        <div className="grid grid-cols-1 gap-x-6 gap-y-[30px] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {items.map((anggota) => (
            <TeamCard key={anggota.slug} anggota={anggota} />
          ))}
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectFilterGrid } from "@/components/sections/project-filter-grid";
import { Container } from "@/components/shared/container";
import { kategoriProyek, proyek } from "@/content/proyek";

export const metadata: Metadata = {
  title: "Proyek",
  description:
    "Studi kasus dan proyek perlindungan yang telah kami kerjakan bersama keluarga, perusahaan, dan pelaku usaha di seluruh Indonesia.",
  alternates: { canonical: "/proyek" },
};

export default function HalamanProyek() {
  return (
    <>
      <PageHero title="Proyek" />
      <section className="space-section">
        <Container>
          <ProjectFilterGrid items={proyek} kategori={kategoriProyek} />
        </Container>
      </section>
    </>
  );
}

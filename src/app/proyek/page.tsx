import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectFilterGrid } from "@/components/sections/project-filter-grid";
import { Container } from "@/components/shared/container";
import { kategoriProyek, proyek } from "@/content/proyek";
import { staticPageMetadata } from "@/lib/seo";

export const metadata: Metadata = staticPageMetadata("/proyek");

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

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/shared/container";
import { JsonLd } from "@/components/seo/json-ld";
import { TeamFormSection } from "@/components/team/team-form-section";
import { TeamProfile } from "@/components/team/team-profile";
import { siteConfig } from "@/config/site";
import { getAnggotaTim, tim } from "@/content/tim";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return tim.map((anggota) => ({ slug: anggota.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tim/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const anggota = getAnggotaTim(slug);
  if (!anggota) return {};

  return pageMetadata({
    title: `${anggota.nama}, ${anggota.jabatan}`,
    description: anggota.bio[0],
    path: `/tim/${anggota.slug}`,
    image: anggota.fotoProfil,
  });
}

export default async function ProfilTim({ params }: PageProps<"/tim/[slug]">) {
  const { slug } = await params;
  const anggota = getAnggotaTim(slug);
  if (!anggota) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: anggota.nama,
          jobTitle: anggota.jabatan,
          description: anggota.bio[0],
          image: absoluteUrl(anggota.fotoProfil.src),
          url: absoluteUrl(`/tim/${anggota.slug}`),
          worksFor: { "@type": "Organization", name: siteConfig.name },
          sameAs: Object.values(anggota.sosial),
        }}
      />
      <PageHero
        title={anggota.nama}
        trail={[{ label: "Tim", href: "/tim" }, { label: anggota.nama }]}
      />
      <section className="space-section">
        <Container>
          <TeamProfile anggota={anggota} />
        </Container>
        <TeamFormSection penerima={anggota.nama} />
      </section>
    </>
  );
}

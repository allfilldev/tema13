import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { ProjectDetailsSection } from "@/components/sections/project-details-section";
import { getProyek, getProyekBersebelahan, proyek } from "@/content/proyek";

export function generateStaticParams() {
  return proyek.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/proyek/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = getProyek(slug);
  if (!data) return {};

  return {
    title: data.judul,
    description: data.ringkasan,
    alternates: { canonical: `/proyek/${data.slug}` },
    openGraph: { title: data.judul, description: data.ringkasan, images: [data.gambarUtama.src] },
  };
}

export default async function HalamanDetailProyek({ params }: PageProps<"/proyek/[slug]">) {
  const { slug } = await params;
  const data = getProyek(slug);
  if (!data) notFound();

  const { sebelumnya, berikutnya } = getProyekBersebelahan(slug);

  return (
    <>
      <PageHero
        title="Detail Proyek"
        trail={[{ label: "Proyek", href: "/proyek" }, { label: data.judul }]}
      />
      <ProjectDetailsSection proyek={data} sebelumnya={sebelumnya} berikutnya={berikutnya} />
    </>
  );
}

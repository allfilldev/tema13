import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/blog/article-detail";
import { BlogLayout } from "@/components/blog/blog-layout";
import { PageHero } from "@/components/layout/page-hero";
import { berita, getBerita, getBeritaBersebelahan } from "@/content/berita";

export function generateStaticParams() {
  return berita.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/berita/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const artikel = getBerita(slug);
  if (!artikel) return {};

  return {
    title: artikel.judul,
    description: artikel.ringkasan,
    alternates: { canonical: `/berita/${artikel.slug}` },
    openGraph: {
      type: "article",
      title: artikel.judul,
      description: artikel.ringkasan,
      publishedTime: artikel.tanggal,
      authors: [artikel.penulis],
      images: [artikel.gambarBesar.src],
    },
  };
}

export default async function HalamanArtikel({ params }: PageProps<"/berita/[slug]">) {
  const { slug } = await params;
  const artikel = getBerita(slug);
  if (!artikel) notFound();

  const { sebelumnya, berikutnya } = getBeritaBersebelahan(slug);

  return (
    <>
      <PageHero
        title="Detail Berita"
        trail={[{ label: "Berita", href: "/berita" }, { label: artikel.judul }]}
      />
      <BlogLayout>
        <ArticleDetail berita={artikel} sebelumnya={sebelumnya} berikutnya={berikutnya} />
      </BlogLayout>
    </>
  );
}

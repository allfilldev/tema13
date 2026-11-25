import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/blog/article-detail";
import { BlogLayout } from "@/components/blog/blog-layout";
import { PageHero } from "@/components/layout/page-hero";
import { berita, getBerita, getBeritaBersebelahan } from "@/content/berita";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return berita.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/berita/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const artikel = getBerita(slug);
  if (!artikel) return {};

  const meta = pageMetadata({
    title: artikel.judul,
    description: artikel.ringkasan,
    path: `/berita/${artikel.slug}`,
    image: artikel.gambarBesar,
    type: "article",
  });

  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: artikel.tanggal,
      authors: [artikel.penulis],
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

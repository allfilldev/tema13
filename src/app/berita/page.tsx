import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogLayout } from "@/components/blog/blog-layout";
import { BERITA_PER_HALAMAN, FilteredPostList } from "@/components/blog/filtered-post-list";
import { PostList } from "@/components/blog/post-list";
import { PageHero } from "@/components/layout/page-hero";
import { beritaTerbaru } from "@/content/berita";

export const metadata: Metadata = {
  title: "Berita",
  description:
    "Artikel, tips, dan kabar terbaru seputar desain, biaya, material, dan perizinan bangunan dari tim Bangun Cipta.",
  alternates: { canonical: "/berita" },
};

const totalHalaman = Math.ceil(beritaTerbaru.length / BERITA_PER_HALAMAN);

function hrefHalaman(halaman: number): string {
  return halaman > 1 ? `/berita?halaman=${halaman}` : "/berita";
}

export default function HalamanBerita({ searchParams }: PageProps<"/berita">) {
  return (
    <>
      <PageHero title="Berita" />
      <BlogLayout>
        <Suspense
          fallback={
            <PostList
              items={beritaTerbaru.slice(0, BERITA_PER_HALAMAN)}
              halamanAktif={1}
              totalHalaman={totalHalaman}
              hrefHalaman={hrefHalaman}
            />
          }
        >
          <FilteredPostList searchParams={searchParams} />
        </Suspense>
      </BlogLayout>
    </>
  );
}

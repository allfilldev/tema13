import Link from "next/link";
import { PostCard } from "@/components/cards/post-card";
import { Pagination } from "@/components/shared/pagination";
import { Button } from "@/components/ui/button";
import type { Berita } from "@/content/berita";

type PostListProps = {
  items: readonly Berita[];
  halamanAktif: number;
  totalHalaman: number;
  hrefHalaman: (halaman: number) => string;
  keteranganSaring?: string;
  jumlahHasil?: number;
};

export function PostList({
  items,
  halamanAktif,
  totalHalaman,
  hrefHalaman,
  keteranganSaring,
  jumlahHasil,
}: PostListProps) {
  return (
    <div>
      {keteranganSaring ? (
        <p
          role="status"
          className="mb-[30px] flex flex-wrap items-center gap-x-4 gap-y-2 font-heading text-lg font-semibold text-title"
        >
          <span>
            {jumlahHasil ?? items.length} artikel untuk {keteranganSaring}
          </span>
          <Link href="/berita" className="text-base text-primary underline underline-offset-4">
            Hapus saring
          </Link>
        </p>
      ) : null}

      {items.length === 0 ? (
        <div className="mb-10 bg-smoke p-10 text-center max-md:px-5">
          <h2 className="mb-2.5 text-[30px] max-md:text-[26px]">Artikel tidak ditemukan</h2>
          <p className="mb-[30px]">
            Coba kata kunci lain atau lihat semua artikel terbaru kami.
          </p>
          <Button asChild variant="theme" size="th">
            <Link href="/berita">Lihat Semua Berita</Link>
          </Button>
        </div>
      ) : (
        items.map((item, index) => (
          <PostCard
            key={item.slug}
            variant="list"
            judul={item.judul}
            href={`/berita/${item.slug}`}
            penulis={item.penulis}
            tanggal={item.tanggal}
            gambar={item.gambarBesar}
            ringkasan={item.ringkasan}
            teksTombol="Baca Selengkapnya"
            priority={index === 0}
            sizes="(min-width: 1400px) 850px, (min-width: 992px) 58vw, 100vw"
          />
        ))
      )}

      <Pagination
        halamanAktif={halamanAktif}
        totalHalaman={totalHalaman}
        hrefHalaman={hrefHalaman}
      />
    </div>
  );
}

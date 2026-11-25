import { PostList } from "@/components/blog/post-list";
import { cariBerita } from "@/content/berita";

export const BERITA_PER_HALAMAN = 4;

type SearchParamsPromise = PageProps<"/berita">["searchParams"];

function nilaiPertama(nilai: string | string[] | undefined): string | undefined {
  const hasil = Array.isArray(nilai) ? nilai[0] : nilai;
  return hasil?.trim() || undefined;
}

export async function FilteredPostList({ searchParams }: { searchParams: SearchParamsPromise }) {
  const params = await searchParams;
  const cari = nilaiPertama(params.cari);
  const kategori = nilaiPertama(params.kategori);

  const hasil = cariBerita({ cari, kategori });
  const totalHalaman = Math.max(1, Math.ceil(hasil.length / BERITA_PER_HALAMAN));
  const halamanDiminta = Number.parseInt(nilaiPertama(params.halaman) ?? "1", 10);
  const halamanAktif = Number.isFinite(halamanDiminta)
    ? Math.min(Math.max(halamanDiminta, 1), totalHalaman)
    : 1;
  const mulai = (halamanAktif - 1) * BERITA_PER_HALAMAN;

  const keterangan: string[] = [];
  if (cari) keterangan.push(`pencarian “${cari}”`);
  if (kategori) keterangan.push(`kategori ${kategori}`);

  function hrefHalaman(halaman: number): string {
    const query = new URLSearchParams();
    if (cari) query.set("cari", cari);
    if (kategori) query.set("kategori", kategori);
    if (halaman > 1) query.set("halaman", String(halaman));
    const teks = query.toString();
    return teks ? `/berita?${teks}` : "/berita";
  }

  return (
    <PostList
      items={hasil.slice(mulai, mulai + BERITA_PER_HALAMAN)}
      halamanAktif={halamanAktif}
      totalHalaman={totalHalaman}
      hrefHalaman={hrefHalaman}
      keteranganSaring={keterangan.join(", ") || undefined}
      jumlahHasil={hasil.length}
    />
  );
}

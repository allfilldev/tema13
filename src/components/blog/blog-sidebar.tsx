import { BannerWidget } from "@/components/blog/banner-widget";
import { CategoryWidget } from "@/components/blog/category-widget";
import { RecentPostsWidget } from "@/components/blog/recent-posts-widget";
import { SearchWidget } from "@/components/blog/search-widget";
import { TagCloudWidget } from "@/components/blog/tag-cloud-widget";
import { siteConfig } from "@/config/site";
import { beritaTerbaru, kategoriBerita, semuaTagBerita } from "@/content/berita";

export function BlogSidebar() {
  return (
    <aside aria-label="Sidebar berita" className="-mb-2.5 max-lg:pt-[30px]">
      <SearchWidget />
      <CategoryWidget
        title="Kategori"
        items={kategoriBerita.map((kategori) => ({
          label: kategori.nama,
          href: `/berita?kategori=${encodeURIComponent(kategori.nama)}`,
          jumlah: kategori.jumlah,
        }))}
      />
      <RecentPostsWidget
        title="Berita Terbaru"
        items={beritaTerbaru.slice(0, 3).map((item) => ({
          href: `/berita/${item.slug}`,
          judul: item.judul,
          tanggal: item.tanggal,
          gambar: item.gambarKecil,
        }))}
      />
      <BannerWidget
        title={"Butuh Bantuan?\nBicara dengan Ahli"}
        text="Hubungi kami kapan saja"
        phoneLabel={siteConfig.contact.phone}
        phoneHref={siteConfig.contact.phoneHref}
        buttonLabel="Hubungi Kami"
        buttonHref="/kontak"
      />
      <TagCloudWidget
        title="Tag"
        items={semuaTagBerita.map((tag) => ({
          label: tag,
          href: `/berita?cari=${encodeURIComponent(tag)}`,
        }))}
      />
    </aside>
  );
}

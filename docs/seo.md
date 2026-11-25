# SEO, GEO, sitemap

Catatan setup. Dokumen ini diperbarui seiring fitur ditambah; bagian "Belum dikerjakan" adalah daftar kerja berikutnya.

"GEO" di sini berarti Generative Engine Optimization (agar muncul/terkutip di jawaban AI). SEO lokal (area layanan, alamat) dicatat terpisah di bagian terakhir.

## Yang sudah ada

| Fitur | File | Keterangan |
| --- | --- | --- |
| Identitas situs | `src/config/site.ts` | `siteConfig` (nama, deskripsi, bahasa, locale, url) dan `sitePages` (daftar halaman publik) |
| Metadata global | `src/app/layout.tsx` | `metadataBase`, title template `%s \| Bangun Cipta`, description, Open Graph + Twitter dasar, `viewport.themeColor`, ikon |
| Metadata per halaman | `src/lib/seo.ts` | `pageMetadata()` (canonical, Open Graph, Twitter, gambar) dan `staticPageMetadata(path)` (halaman di `sitePages`) |
| Gambar OG | `src/app/og/route.tsx` | Gambar 1200x630 (logo + nama) dibuat dengan `ImageResponse`, dirujuk lewat `ogImage` di `src/lib/seo.ts`. Halaman detail memakai foto sendiri |
| Ikon | `public/icons/`, `public/favicon.ico`, `layout.tsx` | Favicon terang/gelap (ikon tanpa badge), `apple-touch-icon` terpisah, ikon manifest |
| Manifest | `src/app/manifest.ts` | Nama, warna tema, ikon 192/512 |
| robots.txt | `src/app/robots.ts` | Izinkan semua, tunjuk ke sitemap |
| sitemap.xml | `src/app/sitemap.ts` | Dibuat dari `sitePages` ditambah slug detail dari `src/content/` (layanan, proyek, tim, berita) |
| llms.txt | `src/app/llms.txt/route.ts` | Ringkasan situs untuk AI, dibuat dari `siteConfig` + `sitePages` |
| JSON-LD | `src/components/seo/json-ld.tsx` | `Organization` (logo, telepon, email, alamat) + `WebSite` di layout; `Service` + `FAQPage` di detail layanan |
| Helper | `src/lib/seo.ts` | `absoluteUrl()`, `serializeJsonLd()` |

Tidak ada package tambahan; semua memakai fitur bawaan Next.

## Environment

`NEXT_PUBLIC_SITE_URL` (lihat `.env.example`) menentukan domain di canonical, sitemap, robots, llms.txt, dan JSON-LD. Jika kosong, jatuh ke `http://localhost:3000`, jadi **wajib diisi di production**. Nilainya ikut tertanam saat build, bukan saat runtime.

## Menambah halaman baru

1. Buat route di `src/app/...`.
2. Daftarkan di `sitePages` (`src/config/site.ts`). Otomatis masuk sitemap dan llms.txt. Halaman detail dinamis (`/layanan/[slug]` dst.) tidak masuk `sitePages`; slug-nya diambil dari `src/content/` di `sitemap.ts`, jadi tambahkan modul baru di sana jika ada jenis detail baru.
3. Di `page.tsx` export `metadata = staticPageMetadata("/path")` (halaman statis) atau `generateMetadata` yang memanggil `pageMetadata({ title, description, path, image })` (halaman detail). Title otomatis diberi akhiran nama situs; tanpa `image`, gambar OG memakai `/og`.
4. Halaman yang tidak boleh diindeks (login, dashboard): jangan masukkan ke `sitePages`, dan set `robots: { index: false }` pada metadata-nya.

## Keputusan dan batasan

- **Sitemap tanpa `lastModified`.** Dengan `cacheComponents: true`, `new Date()` saat prerender membuat build gagal (contoh di doc Next memakainya, tapi tidak berlaku di setup ini). Isi `lastModified` hanya dari data nyata, mis. `updatedAt` konten dari database.
- **Canonical diset per halaman, bukan di layout.** Canonical di layout akan menunjuk semua halaman ke `/`.
- **`twitter:card` = `summary_large_image`**, gambarnya sama dengan OG (`/og` atau foto halaman detail).
- **Metadata file convention tidak dipakai untuk gambar OG dan apple-icon.** Di setup ini `opengraph-image.tsx` dan `apple-icon.png` di `src/app/` tidak ikut disisipkan ke `<head>` (hanya `manifest.ts` yang terbaca), jadi gambar OG dibuat lewat route `/og` dan ikon Apple lewat `icons.apple` di `layout.tsx`, keduanya dirujuk eksplisit. Jangan menambah `opengraph-image` atau `apple-icon` di `src/app/` lagi supaya tidak dobel.
- **Halaman yang mendefinisikan `openGraph` menimpa seluruh objek `openGraph` layout** (bukan digabung), karena itu `pageMetadata()` selalu mengisi `type`, `siteName`, `locale`, `url`, dan gambar.
- **Favicon terang/gelap:** ikon putih tanpa badge tidak terlihat di tab terang, jadi ada dua: `icon-light.png` (ikon biru gradien) dan `icon-dark.png` (ikon putih) dengan `media="(prefers-color-scheme: ...)"`. `public/favicon.ico` (biru) hanya cadangan untuk crawler. `apple-touch-icon.png` dan ikon manifest memakai latar biru penuh (ikon putih) karena iOS dan Android tidak mendukung transparansi.
- **Build:** jalankan dengan `NODE_ENV=production` (atau tanpa `NODE_ENV` di environment). `NODE_ENV=development` membuat prerender gagal dengan "Cannot read properties of null (reading 'useContext')".
- **`<html lang>`** diambil dari `siteConfig.language` (`id`).
- **JSON-LD** disisipkan lewat `<script>` biasa, dengan `<` di-escape (`<`) sesuai panduan Next, supaya data dinamis tidak bisa menutup tag script.
- **llms.txt** adalah usulan standar komunitas, dan belum ada bukti kuat mesin AI utama membacanya. Biayanya kecil, jadi disertakan, tapi jangan dianggap pengganti konten yang jelas, JSON-LD, dan halaman yang bisa di-crawl.
- **Crawler AI** (GPTBot, ClaudeBot, PerplexityBot, dll.) tidak diblokir karena aturan `*` mengizinkan semua. Untuk membatasi, tambah rule per `userAgent` di `robots.ts`.

## Belum dikerjakan

- [ ] **`sameAs`** di `Organization` JSON-LD: isi dengan URL profil sosial asli (nilai di `siteConfig.social` masih URL placeholder, jadi belum disertakan).
- [ ] **Search Console / Bing Webmaster**: verifikasi domain dan submit `sitemap.xml` setelah domain final.
- [ ] **Skema lain**: `BreadcrumbList`, `Article` (berita), `Project`/`CreativeWork` (proyek), `Person` (tim).
- [ ] **Multi-bahasa** (`alternates.languages` / hreflang) bila situs lebih dari satu bahasa. Lihat guide `internationalization.md`.
- [ ] **Validasi** dengan Rich Results Test dan Schema Markup Validator setelah ada URL publik.

## SEO lokal (area layanan)

Belum ada data bisnis, jadi belum diimplementasi. Untuk bisnis jasa lokal, tambahkan `LocalBusiness` (atau subtipe) JSON-LD dengan `address`, `geo`, `areaServed`, `openingHoursSpecification`, `telephone`. Datanya harus sama persis dengan Google Business Profile. Letakkan di halaman terkait (bukan layout), memakai komponen `JsonLd`.

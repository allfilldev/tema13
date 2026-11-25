# Tema Insurax (company profile Bangun Cipta)

Konten situs sudah diganti menjadi company profile **konstruksi & arsitektur** dengan brand contoh **Bangun Cipta**. Nama, alamat, telepon, email, angka statistik, proyek, tim, dan testimoni adalah data placeholder yang wajib diganti klien (`src/config/site.ts` dan `src/content/`). Foto dan kreditnya ada di `docs/kredit-gambar.md`. Struktur di bawah adalah catatan teknis port tema.

Situs ini adalah port template HTML "Insurax - Insurance Company" (folder `insurax-insurance-company-html-template-*/` di root, hanya referensi dan diabaikan ESLint) ke Next.js. Sumber beranda: `home-3.html`.

## Keputusan

- **Tailwind + shadcn, bukan CSS Bootstrap asli.** Template memakai Bootstrap, `style.css` 20 ribu baris, dan plugin jQuery. Semuanya ditulis ulang dengan Tailwind v4 dan komponen React; jQuery/slick/counterup/isotope/magnific diganti shadcn `Carousel` (embla), `CounterNumber`, state React, dan shadcn `Dialog`.
- **Warna: merah menjadi biru `#0162ca`.** Nilai itu varian `body.theme-blue` bawaan template. Ganti tema cukup lewat `--primary` di `src/app/globals.css`. SVG di `public/img` sudah dikonversi dari `#dd3333` ke `#0162ca` (hex SVG tidak bisa memakai token). Ilustrasi `theme-img/error.svg` masih memuat nuansa oranye/merah milik ilustrasinya.
- **Breakpoint = Bootstrap** (sm 576, md 768, lg 992, xl 1200, 2xl 1400) lewat `@theme` di `globals.css`. Media query desktop-first template ditulis sebagai `max-lg:` dan sejenisnya.
- **Font**: Red Hat Display (judul) dan Roboto (isi) lewat `next/font/google`.
- **Ikon**: `lucide-react`, menggantikan Font Awesome Pro (berlisensi, tidak disalin). lucide v1 tidak punya ikon merek, jadi ikon sosial ada di `src/components/shared/social-icons.tsx`.
- **Header sama di semua halaman** (header-layout8 milik Home 03, `position: absolute` di atas konten); menu datar tanpa dropdown: Beranda, Tentang Kami, Layanan, Proyek, Tim, Berita, Kontak (`mainNav` di `src/config/site.ts`).
- **Halaman dibuang**: Home 1/2 (duplikat Beranda), Appointment (dilebur ke form Kontak), Pricing, Typography.
- **Gambar raster** di template hanyalah placeholder abu-abu berukuran tertulis; ganti dengan foto asli di `public/img` (nama file sama) atau ubah path di `src/content/`.
- **Hero**: foto penuh satu hero (`HeroSlide`) diberi `hero_overlay_7.png` (sudah dibiru) dan lapisan `bg-title/35`, sehingga foto tampak samar di latar gelap. Template aslinya memotong foto dengan `mask-image` lengkung; itu dibuang karena tampak janggal.
- **Form (kontak, newsletter, tim)** belum mengirim apa pun; belum ada keputusan backend/email.

## Struktur

- `src/config/site.ts`: identitas, kontak, `mainNav`, `sitePages`.
- `src/content/`: data berbahasa Indonesia bertipe (layanan, proyek, berita, tim, testimoni, beranda).
- `src/components/{layout,sections,cards,shared,...}`: komponen; `src/app/**/page.tsx` hanya merakit.

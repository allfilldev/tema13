import type { Gambar } from "./tipe";

export type HeroSlideData = {
  subjudul: string;
  judul: [string, string];
  teks: string;
  gambar: Gambar;
  tombolUtama: { label: string; href: string };
  tombolKedua: { label: string; href: string };
};

const teksHero =
  "Bangun Cipta merancang dan membangun rumah, ruko, dan gedung dengan anggaran yang jelas, jadwal yang ditepati, dan kualitas yang bisa Anda lihat langsung.";

export const heroSlides: HeroSlideData[] = [
  {
    subjudul: "Arsitek & Kontraktor",
    judul: ["Rumah Impian", "Dibangun dengan Teliti"],
    teks: teksHero,
    gambar: {
      src: "/img/hero/home3-1.jpg",
      lebar: 1920,
      tinggi: 1010,
      alt: "Rumah tinggal modern tropis dua lantai saat senja",
    },
    tombolUtama: { label: "Pelajari Selengkapnya", href: "/tentang-kami" },
    tombolKedua: { label: "Minta Penawaran", href: "/kontak" },
  },
  {
    subjudul: "Desain dan Bangun Terpadu",
    judul: ["Satu Tim", "dari Gambar sampai Serah Terima"],
    teks: teksHero,
    gambar: {
      src: "/img/hero/home3-2.jpg",
      lebar: 1920,
      tinggi: 1010,
      alt: "Arsitek dan insinyur membaca gambar kerja di lokasi proyek",
    },
    tombolUtama: { label: "Pelajari Selengkapnya", href: "/tentang-kami" },
    tombolKedua: { label: "Minta Penawaran", href: "/kontak" },
  },
  {
    subjudul: "Bangunan Komersial dan Gedung",
    judul: ["Struktur Kokoh", "Tampilan yang Bernilai"],
    teks: teksHero,
    gambar: {
      src: "/img/hero/home3-3.jpg",
      lebar: 1920,
      tinggi: 1010,
      alt: "Gedung bertingkat berfasad kaca dengan crane konstruksi",
    },
    tombolUtama: { label: "Pelajari Selengkapnya", href: "/tentang-kami" },
    tombolKedua: { label: "Minta Penawaran", href: "/kontak" },
  },
];

export const videoPerkenalan = {
  src: "https://www.youtube.com/embed/_sI_Ps7JSEk",
  judul: "Video perkenalan Bangun Cipta",
};

export const tentang = {
  subjudul: "Tentang Perusahaan",
  judul: "Merancang dan membangun ruang yang bertahan puluhan tahun.",
  paragraf:
    "Bangun Cipta membantu keluarga dan pelaku usaha mewujudkan bangunan sesuai kebutuhan dan anggaran. Kami menjelaskan setiap keputusan desain dan biaya dengan bahasa yang mudah dipahami, lalu mendampingi Anda sampai bangunan diserahkan.",
  daftar: [
    "Arsitek dan insinyur berlisensi",
    "Anggaran dirinci dan transparan",
    "Garansi pekerjaan 12 bulan",
  ],
  keterampilan: { label: "Kepuasan Klien", nilai: 98 },
  tombol: { label: "Selengkapnya", href: "/tentang-kami" },
  profil: {
    nama: "Budi Santoso",
    jabatan: "Pendiri & Direktur Utama",
    foto: {
      src: "/img/normal/image-1.png",
      lebar: 60,
      tinggi: 60,
      alt: "Foto Budi Santoso, pendiri dan direktur utama Bangun Cipta",
    } satisfies Gambar,
  },
  gambar1: {
    src: "/img/normal/about_4-1.png",
    lebar: 501,
    tinggi: 570,
    alt: "Dua insinyur mendiskusikan denah di lokasi proyek",
  } satisfies Gambar,
  gambar2: {
    src: "/img/normal/about_4-2.png",
    lebar: 350,
    tinggi: 407,
    alt: "Pekerja proyek membaca denah bangunan dari lantai atas",
  } satisfies Gambar,
  gambarKecil: {
    src: "/img/normal/about_4-3.png",
    lebar: 190,
    tinggi: 140,
    alt: "Tangan di atas gambar kerja bangunan",
  } satisfies Gambar,
};

export type StatistikData = {
  ikon: Gambar;
  nilai: number;
  label: string;
};

export const statistik: StatistikData[] = [
  {
    ikon: { src: "/img/icon/counter-icon-3-1.svg", lebar: 60, tinggi: 58, alt: "" },
    nilai: 320,
    label: "Proyek Selesai",
  },
  {
    ikon: { src: "/img/icon/counter-icon-2-2.svg", lebar: 50, tinggi: 50, alt: "" },
    nilai: 315,
    label: "Klien Puas",
  },
  {
    ikon: { src: "/img/icon/counter-icon-3-3.svg", lebar: 60, tinggi: 60, alt: "" },
    nilai: 12,
    label: "Penghargaan Desain",
  },
  {
    ikon: { src: "/img/icon/counter-icon-3-4.svg", lebar: 60, tinggi: 60, alt: "" },
    nilai: 45,
    label: "Tenaga Ahli",
  },
];

export const layananUnggulan = {
  subjudul: "Layanan Kami",
  judul: "Layanan yang Paling Dicari",
  jumlah: 4,
  teksTombol: "Selengkapnya",
  gambar: {
    src: "/img/bg/service-5-left.png",
    lebar: 950,
    tinggi: 780,
    alt: "Tim arsitek mengelilingi maket bangunan",
  } satisfies Gambar,
  penghitung: {
    nilai: 280,
    akhiran: "+",
    label: ["Klien", "Puas"],
  },
};

export const mengapaKami = {
  subjudul: "Pencapaian Kami",
  judul: "Kami membangun hari ini untuk dipakai puluhan tahun.",
  paragraf:
    "Setiap proyek kami jadwalkan, awasi, dan laporkan secara terbuka, sehingga Anda bisa fokus pada hal yang paling penting: memakai bangunan Anda.",
  keterampilan: [
    { label: "Serah Terima Tepat Waktu", nilai: 95 },
    { label: "Kualitas Pekerjaan", nilai: 96 },
  ],
  tombol: { label: "Selengkapnya", href: "/tentang-kami" },
  gambar: {
    src: "/img/normal/wcu-thumb-2.png",
    lebar: 680,
    tinggi: 573,
    alt: "Insinyur menjelaskan rencana kepada klien di lokasi proyek",
  } satisfies Gambar,
  bentuk: {
    src: "/img/shape/wcu-thumb-2-shape.png",
    lebar: 292,
    tinggi: 292,
    alt: "",
  } satisfies Gambar,
  ulasan: {
    nilai: 150,
    akhiran: "+",
    label: "Ulasan Klien",
    gambar: {
      src: "/img/normal/testimonial-group-img2.png",
      lebar: 140,
      tinggi: 60,
      alt: "Foto beberapa klien Bangun Cipta",
    } satisfies Gambar,
  },
};

export const ajakanHubungi = {
  tombol: { label: "Hubungi Kami", href: "/kontak" },
  ikon: {
    src: "/img/icon/cta-icon-1.svg",
    lebar: 40,
    tinggi: 40,
    alt: "",
  } satisfies Gambar,
};

export const ajakanVideo = {
  subjudul: "Pencapaian yang Kami Banggakan",
  judul: "Bangunan yang memberi Anda rasa aman dan bangga setiap hari.",
  tombol: { label: "Konsultasi Gratis", href: "/kontak" },
};

export const testimoniBagian = {
  subjudul: "Testimoni",
  judul: "Kata Klien tentang Hasil Kerja Kami",
  paragraf:
    "Cerita nyata dari klien yang bangunannya sudah selesai dan dipakai, dengan proses yang transparan dan pendampingan yang ramah.",
  gambar: {
    src: "/img/bg/testimonial-bg4.png",
    lebar: 925,
    tinggi: 729,
    alt: "Pasangan klien di depan rumah barunya",
  } satisfies Gambar,
  gambarKiri: {
    src: "/img/testimonial/testi_4.png",
    lebar: 520,
    tinggi: 263,
    alt: "Tim layanan klien Bangun Cipta di kantor",
  } satisfies Gambar,
  bentuk: {
    src: "/img/shape/testi-thumb-4-shape.png",
    lebar: 192,
    tinggi: 192,
    alt: "",
  } satisfies Gambar,
};

export const proyekBagian = {
  subjudul: "Portofolio Terbaru",
  judul: "Karya yang kami banggakan.",
};

const namaMitra = ["Baja Prima", "Semen Nusa", "Keramik Asri", "Kayu Lestari", "Cat Warna"];

export const mitra = {
  subjudul: "Mitra Kami",
  judul: "Bekerja Sama dengan Pemasok dan Klien Terpercaya",
  logo: [1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map(
    (n, i): Gambar & { id: string } => ({
      id: `mitra-${i + 1}`,
      src: `/img/brand/brand1-${n}.png`,
      lebar: 234,
      tinggi: 90,
      alt: `Logo pemasok mitra ${namaMitra[n - 1]}`,
    }),
  ),
};

export const beritaBagian = {
  subjudul: "Blog & Berita",
  judul: "Tips dan Kabar Terbaru Seputar Bangunan",
  jumlah: 3,
  teksTombol: "Baca Selengkapnya",
};

export type TentangData = typeof tentang;
export type LayananUnggulanData = typeof layananUnggulan;
export type MengapaKamiData = typeof mengapaKami;
export type AjakanHubungiData = typeof ajakanHubungi;
export type AjakanVideoData = typeof ajakanVideo;
export type TestimoniBagianData = typeof testimoniBagian;
export type ProyekBagianData = typeof proyekBagian;
export type MitraData = typeof mitra;
export type BeritaBagianData = typeof beritaBagian;

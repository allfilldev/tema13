import type { Gambar } from "./tipe";

export const keunggulanPerusahaan = [
  {
    ikon: "/img/icon/service_icon_about_1.svg",
    judul: "Tim Berlisensi",
    teks: "Arsitek dan insinyur kami bersertifikat, dan setiap proyek dikerjakan sesuai standar bangunan gedung yang berlaku.",
  },
  {
    ikon: "/img/icon/service_icon_about_2.svg",
    judul: "Garansi Pekerjaan",
    teks: "Garansi perbaikan 12 bulan setelah serah terima, tanpa biaya tambahan untuk cacat pekerjaan.",
  },
  {
    ikon: "/img/icon/service_icon_about_3.svg",
    judul: "Anggaran Transparan",
    teks: "Rencana anggaran biaya dirinci per item dan dibahas bersama sebelum pekerjaan dimulai.",
  },
];

export const konsultasi = {
  subjudul: "Kenali Kami",
  judul: "Dari sketsa pertama sampai kunci diserahkan.",
  paragraf:
    "Kami mendengarkan kebutuhan, lahan, dan anggaran Anda lebih dulu, baru menggambar. Desain dan pelaksanaan ditangani satu tim, sehingga yang digambar sama dengan yang dibangun.",
  gambar: {
    src: "/img/normal/wcu-thumb-3.png",
    lebar: 950,
    tinggi: 639,
    alt: "Arsitek Bangun Cipta berdiskusi di studio desain",
  } satisfies Gambar,
  gambarKecil: {
    src: "/img/normal/wcu-thumb-3-2.png",
    lebar: 350,
    tinggi: 300,
    alt: "Tim meninjau gambar kerja bangunan",
  } satisfies Gambar,
  capaian: [
    {
      nilai: 95,
      judul: "Serah Terima Tepat Waktu",
      teks: "Hampir semua proyek kami diserahkan sesuai jadwal yang disepakati di awal kontrak.",
    },
    {
      nilai: 98,
      judul: "Kepuasan Klien",
      teks: "Hampir semua klien menilai hasil bangunan sesuai desain dan merekomendasikan kami ke kerabat.",
    },
  ],
};

export const ajakanTentang = {
  subjudul: "Kenali Kami",
  judul: "Bangunan yang kokoh dan nyaman untuk keluarga dan usaha Anda.",
  label: "Konsultasi Gratis",
  tombol: { label: "Minta Penawaran", href: "/kontak" },
};

export const testimoniTentang = {
  subjudul: "Testimoni",
  judul: "Kata Klien tentang Hasil Kerja Kami",
  gambar: {
    src: "/img/testimonial/testi_3bg.png",
    lebar: 709,
    tinggi: 550,
    alt: "Serah terima kunci rumah kepada pemilik",
  } satisfies Gambar,
};

export type KeunggulanPerusahaanData = (typeof keunggulanPerusahaan)[number];
export type KonsultasiData = typeof konsultasi;
export type AjakanTentangData = typeof ajakanTentang;
export type TestimoniTentangData = typeof testimoniTentang;

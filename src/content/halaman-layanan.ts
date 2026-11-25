import type { Gambar } from "./tipe";

export const daftarLayanan = {
  subjudul: "Layanan Kami",
  judul: "Layanan Desain dan Bangun Terpadu",
  teksTombol: "Selengkapnya",
};

export const alasanMemilih = {
  subjudul: "Mengapa Memilih Kami",
  judul: "Bangunan yang tepat dimulai dari perencanaan yang matang.",
  paragraf:
    "Biaya bangun dipengaruhi luas lahan, kondisi tanah, pilihan material, dan tingkat finishing. Kami membantu Anda menimbang semuanya agar anggaran terpakai untuk hal yang paling berguna, tanpa mengorbankan kekuatan bangunan.",
  gambar: {
    src: "/img/normal/wcu-thumb-1.png",
    lebar: 883,
    tinggi: 764,
    alt: "Tim konstruksi Bangun Cipta di lokasi proyek",
  } satisfies Gambar,
  bentuk: {
    src: "/img/bg/why_bg_shape.png",
    lebar: 575,
    tinggi: 996,
    alt: "",
  } satisfies Gambar,
  keunggulan: [
    {
      ikon: "/img/icon/wcu-icon-2-1.svg",
      judul: "Anggaran terkendali",
      teks: "Rencana biaya dirinci per item dan dipantau selama pembangunan.",
    },
    {
      ikon: "/img/icon/wcu-icon-2-2.svg",
      judul: "Proses jelas dan terjadwal",
      teks: "Setiap tahap punya jadwal dan laporan progres yang mudah dipahami.",
    },
    {
      ikon: "/img/icon/wcu-icon-2-3.svg",
      judul: "Dokumen tertata rapi",
      teks: "Gambar kerja, izin, dan laporan tersimpan dan bisa diminta kapan saja.",
    },
  ],
};

export type DaftarLayananData = typeof daftarLayanan;
export type AlasanMemilihData = typeof alasanMemilih;

export type StatistikLatar = {
  ikon: Gambar;
  nilai: number;
  label: string;
};

export const statistikLayanan: StatistikLatar[] = [
  {
    ikon: { src: "/img/icon/counter-icon-1.svg", lebar: 60, tinggi: 58, alt: "" },
    nilai: 320,
    label: "Proyek Selesai",
  },
  {
    ikon: { src: "/img/icon/counter-icon-2.svg", lebar: 50, tinggi: 50, alt: "" },
    nilai: 315,
    label: "Klien Puas",
  },
  {
    ikon: { src: "/img/icon/counter-icon-3.svg", lebar: 50, tinggi: 50, alt: "" },
    nilai: 12,
    label: "Penghargaan Desain",
  },
  {
    ikon: { src: "/img/icon/counter-icon-4.svg", lebar: 50, tinggi: 50, alt: "" },
    nilai: 45,
    label: "Tenaga Ahli",
  },
];

export type PaketHarga = {
  nama: string;
  harga: string;
  satuan: string;
  keterangan: string;
  unggulan?: boolean;
  fitur: { teks: string; tersedia: boolean }[];
};

export const paketHarga = {
  subjudul: "Paket Layanan",
  judul: "Pilihan Paket Sesuai Kebutuhan Anda.",
  teksPita: "Gratis survei lokasi",
  teksTombol: "Minta Penawaran",
  tombolHref: "/kontak",
  paket: [
    {
      nama: "Paket Desain",
      harga: "Rp 150rb",
      satuan: "/ m²",
      keterangan: "Desain arsitektur dan gambar kerja",
      fitur: [
        { teks: "Konsep dan denah", tersedia: true },
        { teks: "Gambar kerja lengkap", tersedia: true },
        { teks: "Visual 3D eksterior", tersedia: true },
        { teks: "Desain interior", tersedia: false },
        { teks: "Pengawasan pembangunan", tersedia: false },
      ],
    },
    {
      nama: "Paket Desain & Bangun",
      harga: "Rp 4,5jt",
      satuan: "/ m²",
      keterangan: "Dari desain sampai serah terima kunci",
      unggulan: true,
      fitur: [
        { teks: "Konsep dan denah", tersedia: true },
        { teks: "Gambar kerja lengkap", tersedia: true },
        { teks: "Visual 3D eksterior", tersedia: true },
        { teks: "Desain interior", tersedia: false },
        { teks: "Pengawasan pembangunan", tersedia: true },
      ],
    },
    {
      nama: "Paket Lengkap",
      harga: "Rp 6,5jt",
      satuan: "/ m²",
      keterangan: "Termasuk interior dan furnitur",
      fitur: [
        { teks: "Konsep dan denah", tersedia: true },
        { teks: "Gambar kerja lengkap", tersedia: true },
        { teks: "Visual 3D eksterior", tersedia: true },
        { teks: "Desain interior", tersedia: true },
        { teks: "Pengawasan pembangunan", tersedia: true },
      ],
    },
  ] satisfies PaketHarga[],
};

export type PaketHargaData = typeof paketHarga;

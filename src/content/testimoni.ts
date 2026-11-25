import type { Gambar } from "./tipe";

export type Testimoni = {
  id: string;
  nama: string;
  jabatan: string;
  kutipan: string;
  foto: Gambar;
};

export const testimoni: Testimoni[] = [
  {
    id: "rina-kusuma",
    nama: "Rina Kusuma",
    jabatan: "Pemilik Rumah Tinggal",
    kutipan:
      "Rumah kami selesai sesuai jadwal dan hasilnya persis seperti gambar. Tim lapangan rutin mengirim laporan progres mingguan.",
    foto: {
      src: "/img/testimonial/testi_4_1.png",
      lebar: 100,
      tinggi: 100,
      alt: "Foto Rina Kusuma",
    },
  },
  {
    id: "arief-hidayat",
    nama: "Arief Hidayat",
    jabatan: "Pemilik Ruko",
    kutipan:
      "Rencana anggaran dirinci jelas dan tidak ada biaya mendadak di tengah jalan. Ruko kami bisa dibuka sebelum musim ramai.",
    foto: {
      src: "/img/testimonial/testi_4_2.png",
      lebar: 100,
      tinggi: 100,
      alt: "Foto Arief Hidayat",
    },
  },
  {
    id: "dewi-lestari",
    nama: "Dewi Lestari",
    jabatan: "Direktur Usaha Ritel",
    kutipan:
      "Renovasi kantor kami berjalan tanpa menghentikan operasional. Tim Bangun Cipta mengatur pekerjaan per lantai dengan rapi.",
    foto: {
      src: "/img/testimonial/testi_3_1.png",
      lebar: 100,
      tinggi: 100,
      alt: "Foto Dewi Lestari",
    },
  },
  {
    id: "yoga-pratama",
    nama: "Yoga Pratama",
    jabatan: "Pemilik Apartemen",
    kutipan:
      "Desain interior apartemen saya dibuat sesuai gaya hidup dan anggaran. Hasil akhirnya rapi sampai detail terkecil.",
    foto: {
      src: "/img/testimonial/testi_2_1.png",
      lebar: 190,
      tinggi: 190,
      alt: "Foto Yoga Pratama",
    },
  },
];

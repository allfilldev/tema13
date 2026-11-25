import { siteConfig } from "@/config/site";
import type { Gambar } from "./tipe";

export type KeahlianAnggota = {
  label: string;
  nilai: number;
};

export type AnggotaTim = {
  slug: string;
  nama: string;
  jabatan: string;
  foto: Gambar;
  fotoProfil: Gambar;
  bio: string[];
  email: string;
  sosial: {
    facebook: string;
    twitter: string;
    linkedin: string;
  };
  keahlian: [KeahlianAnggota, KeahlianAnggota, KeahlianAnggota];
};

type DataAnggota = {
  slug: string;
  nama: string;
  jabatan: string;
  bio: string[];
  keahlian: AnggotaTim["keahlian"];
};

const sosialBawaan = {
  facebook: "https://www.facebook.com/",
  twitter: "https://www.twitter.com/",
  linkedin: "https://www.linkedin.com/",
};

const domainEmail = siteConfig.contact.email.split("@")[1];

const data: DataAnggota[] = [
  {
    slug: "budi-santoso",
    nama: "Budi Santoso",
    jabatan: "Pendiri & Direktur Utama",
    bio: [
      "Budi mendirikan Bangun Cipta dengan keyakinan bahwa membangun rumah tidak harus membuat pemiliknya cemas. Lebih dari dua puluh tahun ia berkarier di dunia konstruksi, dari pelaksana lapangan sampai memimpin perusahaan.",
      "Ia memastikan setiap proyek dimulai dengan anggaran yang jelas dan berakhir dengan serah terima yang rapi. Di luar pekerjaan, Budi aktif membimbing insinyur muda dan mengisi seminar tentang membangun rumah pertama.",
    ],
    keahlian: [
      { label: "Manajemen Proyek", nilai: 90 },
      { label: "Pengendalian Biaya", nilai: 85 },
      { label: "Negosiasi", nilai: 80 },
    ],
  },
  {
    slug: "sari-wulandari",
    nama: "Sari Wulandari",
    jabatan: "Kepala Arsitek",
    bio: [
      "Sari memimpin studio desain Bangun Cipta, dari konsep awal sampai gambar kerja. Ia merancang bangunan yang menyesuaikan iklim tropis, dengan sirkulasi udara dan cahaya alami yang baik.",
      "Berlatar belakang arsitektur lanskap, Sari terbiasa memadukan bangunan dengan lahan sekitarnya. Karyanya beberapa kali masuk nominasi penghargaan desain hunian.",
    ],
    keahlian: [
      { label: "Desain Arsitektur", nilai: 92 },
      { label: "Desain Tropis", nilai: 88 },
      { label: "Visualisasi 3D", nilai: 80 },
    ],
  },
  {
    slug: "dimas-prakoso",
    nama: "Dimas Prakoso",
    jabatan: "Insinyur Sipil Senior",
    bio: [
      "Dimas menghitung dan memastikan kekuatan struktur setiap bangunan, dari pondasi sampai atap. Ia menyeimbangkan antara efisiensi biaya dan keselamatan penghuni.",
      "Sebelum bergabung, Dimas bekerja di kontraktor gedung bertingkat. Pengalamannya membuat tim mampu menangani lahan sulit dan bangunan dengan bentang lebar.",
    ],
    keahlian: [
      { label: "Perhitungan Struktur", nilai: 92 },
      { label: "Mekanika Tanah", nilai: 80 },
      { label: "Pengawasan Lapangan", nilai: 85 },
    ],
  },
  {
    slug: "ayu-lestari",
    nama: "Ayu Lestari",
    jabatan: "Manajer Proyek",
    bio: [
      "Ayu memastikan setiap proyek berjalan sesuai jadwal dan anggaran. Ia menjadi titik kontak klien selama pembangunan, mengirim laporan progres, dan menyelesaikan kendala sebelum menjadi masalah.",
      "Baginya, komunikasi yang rutin adalah kunci proyek yang tenang. Karena itu ia membangun tim lapangan yang rapi mencatat dan terbuka melapor.",
    ],
    keahlian: [
      { label: "Penjadwalan Proyek", nilai: 90 },
      { label: "Komunikasi Klien", nilai: 88 },
      { label: "Pengendalian Mutu", nilai: 82 },
    ],
  },
  {
    slug: "rizki-ramadhan",
    nama: "Rizki Ramadhan",
    jabatan: "Arsitek Senior",
    bio: [
      "Rizki merancang rumah tinggal dan bangunan komersial kecil. Ia dikenal sabar menjelaskan gambar kepada klien yang baru pertama kali membangun, sampai benar-benar paham.",
      "Ia memegang sertifikasi keahlian arsitek dan rutin mendampingi proses pengurusan izin mendirikan bangunan untuk klien.",
    ],
    keahlian: [
      { label: "Desain Hunian", nilai: 88 },
      { label: "Gambar Kerja", nilai: 90 },
      { label: "Perizinan Bangunan", nilai: 85 },
    ],
  },
  {
    slug: "maya-anggraini",
    nama: "Maya Anggraini",
    jabatan: "Desainer Interior",
    bio: [
      "Maya merancang interior rumah, kantor, dan ruang komersial yang nyaman dipakai dan mudah dirawat. Ia terbiasa memilih material dan furnitur sesuai anggaran klien.",
      "Pendekatannya praktis: ia turun langsung ke lokasi, mengukur kebiasaan penghuni, lalu menyusun tata ruang, pencahayaan, dan palet material yang konsisten.",
    ],
    keahlian: [
      { label: "Tata Ruang", nilai: 88 },
      { label: "Pemilihan Material", nilai: 85 },
      { label: "Desain Pencahayaan", nilai: 78 },
    ],
  },
  {
    slug: "hendra-gunawan",
    nama: "Hendra Gunawan",
    jabatan: "Estimator & Quantity Surveyor",
    bio: [
      "Hendra menyusun rencana anggaran biaya dari gambar kerja, menghitung volume pekerjaan dan harga material secara rinci. Hasilnya menjadi dasar kontrak yang adil bagi klien dan perusahaan.",
      "Dengan latar belakang teknik sipil dan pengalaman sebagai pelaksana, Hendra mampu menilai harga satuan dengan akurat sehingga anggaran jarang meleset.",
    ],
    keahlian: [
      { label: "Perhitungan Volume", nilai: 90 },
      { label: "Analisis Harga Satuan", nilai: 86 },
      { label: "Pengadaan Material", nilai: 80 },
    ],
  },
  {
    slug: "intan-permata",
    nama: "Intan Permata",
    jabatan: "Koordinator K3 & Mutu",
    bio: [
      "Intan memastikan setiap lokasi proyek menerapkan keselamatan dan kesehatan kerja, mulai dari perlengkapan pelindung sampai prosedur kerja di ketinggian. Ia juga memeriksa mutu pekerjaan sebelum tiap tahap dinyatakan selesai.",
      "Setiap temuan dicatat dan ditindaklanjuti bersama pelaksana. Pendekatan itu membuat proyek kami bersih, aman, dan minim pekerjaan ulang.",
    ],
    keahlian: [
      { label: "Keselamatan Kerja", nilai: 90 },
      { label: "Pengendalian Mutu", nilai: 88 },
      { label: "Dokumentasi Proyek", nilai: 80 },
    ],
  },
];

export const tim: AnggotaTim[] = data.map((anggota, index) => ({
  ...anggota,
  foto: {
    src: `/img/team/team_3_${index + 1}.png`,
    lebar: 300,
    tinggi: 300,
    alt: `Foto ${anggota.nama}, ${anggota.jabatan} ${siteConfig.name}`,
  },
  fotoProfil: {
    src: `/img/team/team_details_${index + 1}.png`,
    lebar: 570,
    tinggi: 585,
    alt: `Foto profil ${anggota.nama}, ${anggota.jabatan} ${siteConfig.name}`,
  },
  email: `${anggota.slug.split("-")[0]}@${domainEmail}`,
  sosial: sosialBawaan,
}));

export function getAnggotaTim(slug: string): AnggotaTim | undefined {
  return tim.find((anggota) => anggota.slug === slug);
}

export const timBagian = {
  subjudul: "Tim Kami",
  judul: `Tim Berpengalaman di Balik ${siteConfig.name}`,
};

export type TimBagianData = typeof timBagian;

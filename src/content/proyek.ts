import type { Gambar } from "./tipe";

export type Proyek = {
  slug: string;
  judul: string;
  kategori: string;
  ringkasan: string;
  gambar: Gambar;
  gambarKotak: Gambar;
  klien: string;
  lokasi: string;
  tanggal: string;
  deskripsi: string[];
  rangkuman: string[];
  gambarUtama: Gambar;
  gambarSamping: Gambar;
  galeri: Gambar[];
  gambarNavigasi: Gambar;
};

type DataProyek = Omit<
  Proyek,
  "gambarUtama" | "gambarSamping" | "galeri" | "gambarNavigasi"
>;

function potret(n: number, alt: string): Gambar {
  return { src: `/img/project/portfolio_3_${n}.png`, lebar: 460, tinggi: 500, alt };
}

function kotak(n: number, alt: string): Gambar {
  return { src: `/img/project/portfolio_4_${n}.png`, lebar: 410, tinggi: 410, alt };
}

function lengkapi(data: DataProyek): Proyek {
  const { judul } = data;
  return {
    ...data,
    gambarUtama: {
      src: "/img/project/project_details.png",
      lebar: 850,
      tinggi: 500,
      alt: `Foto utama proyek ${judul}`,
    },
    gambarSamping: {
      src: "/img/project/project_details2.png",
      lebar: 410,
      tinggi: 500,
      alt: `Detail arsitektur proyek ${judul}`,
    },
    galeri: [3, 4, 5].map((n, index) => ({
      src: `/img/project/project_details${n}.png`,
      lebar: 410,
      tinggi: 410,
      alt: `Dokumentasi ${index + 1} proyek ${judul}`,
    })),
    gambarNavigasi: {
      src: "/img/project/project_details6.png",
      lebar: 100,
      tinggi: 100,
      alt: judul,
    },
  };
}

const dataProyek: DataProyek[] = [
  {
    slug: "rumah-tropis-bintaro",
    judul: "Rumah Tropis Bintaro",
    kategori: "Rumah Tinggal",
    ringkasan:
      "Rumah dua lantai di lahan 200 m² dengan bukaan besar, kolam kecil, dan taman dalam.",
    gambar: potret(1, "Rumah tinggal modern tropis dua lantai"),
    gambarKotak: kotak(1, "Rumah tinggal modern tropis dua lantai"),
    klien: "Keluarga Kusuma",
    lokasi: "Tangerang Selatan",
    tanggal: "2023-01-29",
    deskripsi: [
      "Klien menginginkan rumah yang terang, sejuk tanpa pendingin ruangan sepanjang hari, dan mudah dirawat. Kami merancang massa bangunan memanjang dengan ventilasi silang, teras berkanopi lebar, dan taman dalam yang membawa cahaya ke tengah rumah.",
      "Struktur memakai beton bertulang dengan atap rangka baja ringan. Seluruh pekerjaan dijadwalkan dalam delapan bulan dan diserahkan sesuai tanggal yang disepakati di kontrak.",
    ],
    rangkuman: [
      "Rumah diserahkan tepat waktu dengan anggaran sesuai kontrak. Pengukuran setelah penghuni masuk menunjukkan suhu ruang tamu lebih rendah dibanding rumah sebelumnya, dan tagihan listrik pendingin ruangan turun signifikan.",
    ],
  },
  {
    slug: "ruko-tiga-lantai-bsd",
    judul: "Ruko Tiga Lantai BSD",
    kategori: "Komersial",
    ringkasan:
      "Deretan empat unit ruko tiga lantai dengan fasad seragam dan lantai dasar fleksibel.",
    gambar: potret(2, "Deretan ruko tiga lantai dengan fasad seragam"),
    gambarKotak: kotak(2, "Deretan ruko tiga lantai dengan fasad seragam"),
    klien: "PT Mitra Niaga Sejahtera",
    lokasi: "Tangerang",
    tanggal: "2023-03-18",
    deskripsi: [
      "Pemilik ingin empat unit ruko yang bisa disewakan ke berbagai jenis usaha. Kami merancang lantai dasar dengan bentang bebas tanpa kolom di tengah, tangga di sisi, dan fasad dengan elemen aluminium yang mudah dirawat.",
      "Pekerjaan dibagi per unit sehingga unit pertama sudah bisa disewakan sebelum unit terakhir selesai, membantu arus kas pemilik.",
    ],
    rangkuman: [
      "Keempat unit selesai dalam sepuluh bulan. Unit pertama diserahkan lebih awal dan langsung disewa, sementara unit lain terisi dalam tiga bulan setelah serah terima.",
    ],
  },
  {
    slug: "gedung-kantor-jakarta",
    judul: "Gedung Kantor Jakarta Selatan",
    kategori: "Komersial",
    ringkasan:
      "Gedung kantor lima lantai berfasad kaca dengan ruang kerja terbuka dan atap hijau.",
    gambar: potret(3, "Gedung kantor modern berfasad kaca"),
    gambarKotak: kotak(3, "Gedung kantor modern berfasad kaca"),
    klien: "PT Karya Teknologi Nusantara",
    lokasi: "Jakarta Selatan",
    tanggal: "2023-05-07",
    deskripsi: [
      "Klien membutuhkan kantor yang efisien energi dan mudah ditata ulang. Kami memakai fasad kaca berlapis dengan sirip peneduh, lantai kerja tanpa kolom perantara, dan atap hijau untuk menurunkan suhu lantai teratas.",
      "Pekerjaan struktur dan mekanikal-elektrikal dikoordinasikan dalam satu model agar benturan antar-disiplin ditemukan sebelum konstruksi.",
    ],
    rangkuman: [
      "Gedung selesai tanpa pekerjaan ulang besar di lapangan. Konsumsi energi pendinginan tercatat lebih rendah dari target desain pada tahun pertama operasional.",
    ],
  },
  {
    slug: "renovasi-rumah-klasik",
    judul: "Renovasi Rumah Klasik Menteng",
    kategori: "Renovasi",
    ringkasan:
      "Pemugaran rumah gaya kolonial: struktur diperkuat, instalasi diganti, tampilan asli dipertahankan.",
    gambar: potret(4, "Rumah bergaya klasik yang telah direnovasi"),
    gambarKotak: kotak(4, "Rumah bergaya klasik yang telah direnovasi"),
    klien: "Keluarga Wirawan",
    lokasi: "Jakarta Pusat",
    tanggal: "2023-07-22",
    deskripsi: [
      "Rumah berusia lebih dari enam puluh tahun ini mengalami rembesan, instalasi listrik usang, dan retak pada beberapa dinding. Kami memeriksa kondisi struktur terlebih dulu, lalu memperkuat bagian yang lemah tanpa membongkar elemen fasad asli.",
      "Jendela kayu, ubin tegel, dan lis plafon dipulihkan oleh tukang spesialis, sementara instalasi listrik dan plumbing diganti total di balik dinding.",
    ],
    rangkuman: [
      "Rumah kembali layak huni dengan karakter aslinya terjaga. Rembesan teratasi dan seluruh instalasi kini memenuhi standar keselamatan terbaru.",
    ],
  },
  {
    slug: "interior-apartemen-kemang",
    judul: "Interior Apartemen Kemang",
    kategori: "Interior",
    ringkasan:
      "Desain interior apartemen 78 m² dengan furnitur tertanam dan palet material hangat.",
    gambar: potret(5, "Ruang hidup apartemen modern yang rapi"),
    gambarKotak: kotak(5, "Ruang hidup apartemen modern yang rapi"),
    klien: "Yoga Pratama",
    lokasi: "Jakarta Selatan",
    tanggal: "2023-08-30",
    deskripsi: [
      "Pemilik bekerja dari rumah dan sering menerima tamu, sehingga ruang kerja dan ruang tamu perlu bisa berganti fungsi. Kami merancang lemari tertanam yang menyimpan meja lipat, rak buku, dan penyimpanan, sehingga ruangan terasa lapang.",
      "Palet kayu, putih, dan aksen hijau dipilih agar hangat tanpa terasa sempit. Pencahayaan dibuat berlapis dengan lampu tersembunyi dan lampu fokus.",
    ],
    rangkuman: [
      "Apartemen selesai dalam tujuh minggu. Seluruh furnitur dibuat sesuai ukuran di workshop sehingga pemasangan di lokasi hanya memakan beberapa hari.",
    ],
  },
  {
    slug: "klaster-perumahan-cibubur",
    judul: "Klaster Perumahan Cibubur",
    kategori: "Rumah Tinggal",
    ringkasan:
      "Perencanaan dan pembangunan klaster 24 rumah dengan taman bersama dan jalan lingkungan.",
    gambar: potret(6, "Foto udara klaster perumahan"),
    gambarKotak: kotak(6, "Foto udara klaster perumahan"),
    klien: "PT Griya Asri Mandiri",
    lokasi: "Bogor",
    tanggal: "2023-09-14",
    deskripsi: [
      "Pengembang meminta tiga tipe rumah dalam satu klaster dengan biaya per unit yang terkendali. Kami menyusun modul struktur yang seragam sehingga pengadaan material bisa dilakukan sekaligus dan harga satuan lebih rendah.",
      "Tata letak menempatkan taman bersama di tengah klaster, jalan lingkungan satu arah, dan resapan air di tiap kavling untuk mengurangi genangan.",
    ],
    rangkuman: [
      "Dua puluh empat rumah diserahkan bertahap dalam empat belas bulan. Pengadaan massal membantu menahan kenaikan biaya material selama proyek berjalan.",
    ],
  },
  {
    slug: "kafe-industrial-bandung",
    judul: "Kafe Industrial Bandung",
    kategori: "Komersial",
    ringkasan:
      "Alih fungsi gudang lama menjadi kafe dengan struktur baja terbuka dan area luar teduh.",
    gambar: potret(7, "Kafe dengan gaya industrial yang hangat"),
    gambarKotak: kotak(7, "Kafe dengan gaya industrial yang hangat"),
    klien: "Dewi Lestari",
    lokasi: "Bandung, Jawa Barat",
    tanggal: "2023-11-04",
    deskripsi: [
      "Klien memiliki gudang tua dan ingin mengubahnya menjadi kafe tanpa kehilangan karakter bangunan. Kami mempertahankan rangka baja dan dinding bata, menambah mezanin kayu, dan membuka sebagian atap untuk cahaya alami.",
      "Dapur, area pelanggan, dan area luar ditata agar alur pelayan dan tamu tidak bersilangan.",
    ],
    rangkuman: [
      "Kafe dibuka sesuai target klien dan menjadi tempat ramai pada bulan pertama. Biaya alih fungsi lebih rendah dibanding membangun baru di lahan lain.",
    ],
  },
  {
    slug: "villa-kolam-renang-ubud",
    judul: "Villa Kolam Renang Ubud",
    kategori: "Rumah Tinggal",
    ringkasan:
      "Villa dua kamar berkolam renang dengan atap alang-alang dan material alami setempat.",
    gambar: potret(8, "Villa dengan kolam renang dan taman tropis"),
    gambarKotak: kotak(8, "Villa dengan kolam renang dan taman tropis"),
    klien: "Keluarga Hidayat",
    lokasi: "Gianyar, Bali",
    tanggal: "2023-12-12",
    deskripsi: [
      "Pemilik membutuhkan villa pribadi yang juga bisa disewakan. Kami merancang dua kamar yang menghadap kolam, ruang tengah terbuka, dan atap alang-alang dengan rangka kayu yang tahan lembap.",
      "Material batu, kayu, dan ubin dipasok dari pengrajin setempat untuk menekan biaya dan menjaga karakter lingkungan.",
    ],
    rangkuman: [
      "Villa selesai dalam sebelas bulan dan langsung disewakan pada musim ramai. Perawatan kolam dan atap dijelaskan lewat panduan tertulis yang kami serahkan bersama kunci.",
    ],
  },
];

export const proyek: Proyek[] = dataProyek.map(lengkapi);

export const kategoriProyek: string[] = [...new Set(proyek.map((item) => item.kategori))];

export function getProyek(slug: string): Proyek | undefined {
  return proyek.find((item) => item.slug === slug);
}

export function getProyekBersebelahan(slug: string): { sebelumnya: Proyek; berikutnya: Proyek } {
  const indeks = Math.max(
    0,
    proyek.findIndex((item) => item.slug === slug),
  );
  return {
    sebelumnya: proyek[(indeks - 1 + proyek.length) % proyek.length],
    berikutnya: proyek[(indeks + 1) % proyek.length],
  };
}

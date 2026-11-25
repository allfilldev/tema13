import type { Gambar } from "./tipe";

export type Keunggulan = {
  ikon: string;
  judul: string;
  teks: string;
};

export type PertanyaanUmum = {
  tanya: string;
  jawab: string;
};

export type Layanan = {
  slug: string;
  judul: string;
  ringkasan: string;
  ikon: string;
  ikonBeranda?: string;
  gambar: Gambar;

  gambarDetail: Gambar;
  judulDetail: string;
  deskripsi: [string, string];
  keunggulan: Keunggulan[];
  paragrafPenutup: string;
  manfaat: {
    judul: string;
    daftar: string[];
    gambar: Gambar;
  };
  faq: PertanyaanUmum[];
};

const gambarDetail = (alt: string): Gambar => ({
  src: "/img/service/service_details.jpg",
  lebar: 850,
  tinggi: 500,
  alt,
});

const gambarManfaat = (alt: string): Gambar => ({
  src: "/img/service/service_details2.jpg",
  lebar: 410,
  tinggi: 240,
  alt,
});

const gambarKartu = (n: number, alt: string): Gambar => ({
  src: `/img/service/service_1_${n}.jpg`,
  lebar: 410,
  tinggi: 270,
  alt,
});

const ikonKeunggulan = [
  "/img/icon/wcu-icon-2-1.svg",
  "/img/icon/wcu-icon-2-2.svg",
  "/img/icon/wcu-icon-2-3.svg",
];

function keunggulan(
  data: [string, string][],
): Keunggulan[] {
  return data.map(([judul, teks], index) => ({
    ikon: ikonKeunggulan[index],
    judul,
    teks,
  }));
}

export const layanan: Layanan[] = [
  {
    slug: "desain-arsitektur",
    judul: "Desain Arsitektur",
    ringkasan:
      "Desain rumah dan bangunan yang sesuai lahan, iklim tropis, dan anggaran, lengkap dengan gambar kerja.",
    ikon: "/img/icon/service_icon_1_1.svg",
    ikonBeranda: "/img/icon/service_icon_4_1.svg",
    gambar: gambarKartu(1, "Arsitek menggambar denah dengan maket rumah"),
    gambarDetail: gambarDetail("Pembangunan gedung bertingkat saat sore hari"),
    judulDetail: "Desain yang indah, nyaman, dan bisa dibangun.",
    deskripsi: [
      "Kami memulai dari kebutuhan Anda: jumlah penghuni, kebiasaan, dan lahan yang tersedia. Dari situ kami menyusun konsep, denah, tampak, dan visual tiga dimensi supaya Anda bisa membayangkan bangunan sebelum dibangun.",
      "Setiap gambar dilengkapi gambar kerja arsitektur, struktur, dan utilitas yang cukup rinci untuk dihitung biayanya dan langsung dikerjakan di lapangan, tanpa tebak-tebakan.",
    ],
    keunggulan: keunggulan([
      ["Desain sesuai iklim tropis", "Ventilasi silang, peneduh, dan cahaya alami dipikirkan sejak denah."],
      ["Visual 3D sebelum dibangun", "Anda melihat bentuk dan suasana bangunan sebelum menyetujui desain."],
      ["Gambar kerja lengkap", "Gambar siap dihitung biayanya dan dipakai untuk pengurusan izin."],
    ]),
    paragrafPenutup:
      "Semakin awal kami dilibatkan, semakin banyak yang bisa dihemat. Bawa saja sertifikat lahan, foto kondisi sekitar, dan daftar kebutuhan ruang. Dari situ kami bisa memberi gambaran awal tanpa biaya.",
    manfaat: {
      judul: "Manfaat Desain Arsitektur",
      daftar: [
        "Denah yang efisien dan nyaman dipakai",
        "Biaya bangun lebih mudah diperkirakan",
        "Gambar siap untuk pengurusan izin",
        "Bangunan sesuai karakter dan gaya hidup Anda",
      ],
      gambar: gambarManfaat("Insinyur berhelm memeriksa lokasi proyek"),
    },
    faq: [
      {
        tanya: "Berapa lama proses desain?",
        jawab:
          "Rumah tinggal biasanya memerlukan enam sampai delapan minggu sampai gambar kerja lengkap, tergantung jumlah revisi dan kecepatan keputusan Anda.",
      },
      {
        tanya: "Apakah saya bisa merevisi desain?",
        jawab:
          "Bisa. Paket kami mencakup beberapa putaran revisi pada tahap konsep. Perubahan besar setelah gambar kerja selesai dihitung sebagai pekerjaan tambahan.",
      },
      {
        tanya: "Apakah desain bisa dikerjakan tanpa saya membangun di Bangun Cipta?",
        jawab:
          "Bisa. Gambar kami disusun sesuai standar sehingga dapat dipakai kontraktor lain, walau kami menyarankan satu tim agar desain dan pelaksanaan tetap selaras.",
      },
      {
        tanya: "Apakah desain sudah termasuk interior?",
        jawab:
          "Tidak otomatis. Desain interior ditawarkan sebagai layanan terpisah atau dalam paket lengkap.",
      },
    ],
  },
  {
    slug: "konstruksi-bangunan",
    judul: "Konstruksi Bangunan",
    ringkasan:
      "Pembangunan rumah, ruko, dan gedung dengan tenaga ahli, jadwal terukur, dan pengawasan mutu berlapis.",
    ikon: "/img/icon/service_icon_1_2.svg",
    ikonBeranda: "/img/icon/service_icon_4_2.svg",
    gambar: gambarKartu(2, "Rangka bangunan dengan besi tulangan dan pekerja"),
    gambarDetail: gambarDetail("Pembangunan gedung bertingkat saat sore hari"),
    judulDetail: "Dibangun kokoh, diserahkan tepat waktu.",
    deskripsi: [
      "Tim lapangan kami mengerjakan dari pekerjaan tanah dan pondasi, struktur, sampai finishing. Setiap tahap punya jadwal, daftar pemeriksaan mutu, dan laporan foto yang Anda terima secara berkala.",
      "Pembayaran terikat pada progres pekerjaan yang sudah diperiksa, sehingga Anda hanya membayar untuk yang sudah selesai dan sesuai gambar.",
    ],
    keunggulan: keunggulan([
      ["Struktur dihitung insinyur sipil", "Setiap elemen struktur dihitung dan diperiksa sebelum dicor."],
      ["Laporan progres mingguan", "Foto dan catatan pekerjaan dikirim rutin, tanpa Anda harus meminta."],
      ["Pembayaran sesuai progres", "Termin dibayar setelah pekerjaan diperiksa dan disetujui bersama."],
    ]),
    paragrafPenutup:
      "Sebelum mulai, kami mengadakan rapat pra-konstruksi untuk menyepakati jadwal, gambar yang berlaku, dan kontak penanggung jawab. Langkah singkat ini mencegah banyak salah paham di lapangan.",
    manfaat: {
      judul: "Manfaat Konstruksi Bersama Kami",
      daftar: [
        "Jadwal dan anggaran tertulis dalam kontrak",
        "Pengawasan mutu pada setiap tahap",
        "Pekerja terlatih dan menerapkan K3",
        "Garansi pekerjaan 12 bulan",
      ],
      gambar: gambarManfaat("Insinyur berhelm memeriksa lokasi proyek"),
    },
    faq: [
      {
        tanya: "Berapa lama membangun rumah dua lantai?",
        jawab:
          "Rata-rata delapan sampai dua belas bulan untuk rumah dua lantai, tergantung luas, kondisi tanah, dan tingkat finishing. Jadwal pasti ditulis di kontrak.",
      },
      {
        tanya: "Bagaimana bila ada pekerjaan tambahan di tengah proyek?",
        jawab:
          "Setiap tambahan dibahas dan disetujui tertulis lebih dulu, lengkap dengan biaya dan dampak jadwalnya. Tidak ada pekerjaan tambahan yang ditagih tanpa persetujuan.",
      },
      {
        tanya: "Apakah saya boleh meninjau lokasi?",
        jawab:
          "Boleh. Kami menyarankan kunjungan terjadwal agar Anda aman dan manajer proyek bisa mendampingi, selain laporan rutin yang kami kirim.",
      },
      {
        tanya: "Apa yang dicakup garansi?",
        jawab:
          "Garansi 12 bulan mencakup cacat pekerjaan seperti retak yang bukan akibat penggunaan, kebocoran, dan instalasi yang tidak berfungsi sebagaimana mestinya.",
      },
    ],
  },
  {
    slug: "desain-interior",
    judul: "Desain Interior",
    ringkasan:
      "Tata ruang, material, pencahayaan, dan furnitur yang dirancang sesuai gaya hidup dan anggaran Anda.",
    ikon: "/img/icon/service_icon_1_3.svg",
    ikonBeranda: "/img/icon/service_icon_4_3.svg",
    gambar: gambarKartu(3, "Ruang tamu modern yang rapi"),
    gambarDetail: gambarDetail("Pembangunan gedung bertingkat saat sore hari"),
    judulDetail: "Ruang yang nyaman dipakai setiap hari.",
    deskripsi: [
      "Kami mulai dari cara Anda memakai ruangan, lalu menyusun tata letak, pilihan material, dan pencahayaan. Furnitur tertanam dan lemari dirancang sesuai ukuran agar setiap sudut terpakai.",
      "Palet material dipilih dengan mempertimbangkan perawatan dan ketahanan, sehingga hasilnya tidak hanya indah saat serah terima, tetapi juga bertahan bertahun-tahun.",
    ],
    keunggulan: keunggulan([
      ["Tata ruang sesuai kebiasaan", "Ruang disusun dari cara Anda bekerja, bersantai, dan menerima tamu."],
      ["Furnitur dibuat sesuai ukuran", "Lemari dan rak tertanam dibuat presisi di workshop."],
      ["Material mudah dirawat", "Pilihan material mempertimbangkan ketahanan dan perawatan jangka panjang."],
    ]),
    paragrafPenutup:
      "Interior paling efektif dirancang bersamaan dengan denah bangunan. Bila bangunan Anda sudah berdiri, tidak masalah: kami mulai dari pengukuran ulang dan kebutuhan Anda hari ini.",
    manfaat: {
      judul: "Manfaat Desain Interior",
      daftar: [
        "Ruangan terasa lebih lapang dan tertata",
        "Penyimpanan cukup tanpa memenuhi ruang",
        "Pencahayaan nyaman untuk tiap aktivitas",
        "Anggaran terkendali sejak pemilihan material",
      ],
      gambar: gambarManfaat("Insinyur berhelm memeriksa lokasi proyek"),
    },
    faq: [
      {
        tanya: "Apakah desain interior bisa untuk apartemen kecil?",
        jawab:
          "Bisa, dan justru paling terasa manfaatnya. Furnitur tertanam dan lipat membantu apartemen kecil terasa lebih lega.",
      },
      {
        tanya: "Apakah furnitur sudah termasuk?",
        jawab:
          "Furnitur custom dan lemari tertanam bisa dimasukkan ke penawaran. Furnitur lepas dapat dibeli sendiri atau kami bantu pilihkan.",
      },
      {
        tanya: "Berapa lama pengerjaannya?",
        jawab:
          "Desain biasanya tiga sampai lima minggu, dan pelaksanaan lima sampai dua belas minggu tergantung luas dan jumlah furnitur custom.",
      },
      {
        tanya: "Bisakah saya memilih material sendiri?",
        jawab:
          "Tentu. Kami menyiapkan beberapa usulan dengan kisaran harga, dan Anda bebas memilih atau mengganti sesuai selera.",
      },
    ],
  },
  {
    slug: "renovasi-perbaikan",
    judul: "Renovasi & Perbaikan",
    ringkasan:
      "Perbaikan, penambahan ruang, dan pemugaran bangunan lama dengan pemeriksaan kondisi di awal.",
    ikon: "/img/icon/service_icon_1_4.svg",
    ikonBeranda: "/img/icon/service_icon_4_4.svg",
    gambar: gambarKartu(4, "Ruangan yang sedang direnovasi dan dicat"),
    gambarDetail: gambarDetail("Pembangunan gedung bertingkat saat sore hari"),
    judulDetail: "Bangunan lama, kualitas baru.",
    deskripsi: [
      "Renovasi dimulai dengan pemeriksaan: kami memeriksa struktur, atap, instalasi, dan kebocoran sebelum menyusun rencana. Dari situ Anda tahu mana yang wajib diperbaiki dan mana yang bisa menyusul.",
      "Pekerjaan dijadwalkan agar sebagian rumah atau kantor tetap bisa dipakai, dengan area kerja yang dipisahkan dan dibersihkan setiap hari.",
    ],
    keunggulan: keunggulan([
      ["Pemeriksaan kondisi di awal", "Masalah tersembunyi dicatat sebelum pekerjaan dan anggaran dikunci."],
      ["Pekerjaan bertahap", "Penghuni tetap bisa memakai sebagian ruangan selama renovasi."],
      ["Area kerja bersih", "Debu dan sampah dikendalikan agar tidak mengganggu sekitar."],
    ]),
    paragrafPenutup:
      "Untuk bangunan tua, kami menyarankan cadangan anggaran sekitar sepuluh persen. Kondisi di balik dinding dan lantai kadang baru terlihat saat pembongkaran.",
    manfaat: {
      judul: "Manfaat Renovasi Terencana",
      daftar: [
        "Struktur dan instalasi kembali aman",
        "Kebocoran dan rembesan teratasi tuntas",
        "Tata ruang lebih sesuai kebutuhan sekarang",
        "Nilai bangunan meningkat",
      ],
      gambar: gambarManfaat("Insinyur berhelm memeriksa lokasi proyek"),
    },
    faq: [
      {
        tanya: "Apakah renovasi perlu izin?",
        jawab:
          "Perubahan yang menyangkut struktur, luas, atau fungsi bangunan umumnya memerlukan persetujuan. Kami memeriksa ketentuan daerah Anda dan membantu pengurusannya.",
      },
      {
        tanya: "Bisakah tinggal di rumah selama renovasi?",
        jawab:
          "Sering bisa, bila pekerjaan dibagi per area. Kami menyusun urutan kerja bersama Anda agar ruang yang dipakai tetap nyaman.",
      },
      {
        tanya: "Bagaimana biaya renovasi dihitung?",
        jawab:
          "Setelah survei, kami menyusun rencana anggaran biaya dari volume pekerjaan. Bagian yang belum pasti ditandai dan dikaitkan dengan dana cadangan.",
      },
      {
        tanya: "Apakah ada garansi untuk renovasi?",
        jawab:
          "Ada. Garansi 12 bulan berlaku untuk pekerjaan yang kami kerjakan, dengan pengecualian kondisi lama yang sudah dijelaskan di awal.",
      },
    ],
  },
  {
    slug: "manajemen-proyek",
    judul: "Manajemen Proyek",
    ringkasan:
      "Perencanaan jadwal, pengendalian biaya, dan pengawasan mutu untuk proyek yang Anda bangun dengan kontraktor lain.",
    ikon: "/img/icon/service_icon_1_5.svg",
    ikonBeranda: "/img/icon/service_icon_4_5.svg",
    gambar: gambarKartu(5, "Manajer lapangan berhelm meninjau jadwal di tablet"),
    gambarDetail: gambarDetail("Pembangunan gedung bertingkat saat sore hari"),
    judulDetail: "Proyek tertib, biaya terkendali.",
    deskripsi: [
      "Bila Anda sudah memiliki kontraktor atau mengelola beberapa pekerjaan sekaligus, manajer proyek kami menjadi wakil Anda di lapangan: memeriksa jadwal, kualitas, dan tagihan.",
      "Anda menerima laporan berkala yang ringkas, berisi progres, kendala, dan keputusan yang perlu Anda ambil, tanpa harus membaca dokumen teknis yang tebal.",
    ],
    keunggulan: keunggulan([
      ["Wakil Anda di lapangan", "Manajer proyek memeriksa pekerjaan dan menyampaikan temuan apa adanya."],
      ["Jadwal dan biaya dipantau", "Selisih terhadap rencana ditandai sejak dini, bukan di akhir."],
      ["Laporan ringkas", "Ringkasan progres dan keputusan yang dibutuhkan, dalam bahasa yang mudah dipahami."],
    ]),
    paragrafPenutup:
      "Layanan ini paling bermanfaat bila dimulai sebelum kontrak dengan kontraktor ditandatangani, agar jadwal, termin, dan standar mutu tertulis dengan jelas.",
    manfaat: {
      judul: "Manfaat Manajemen Proyek",
      daftar: [
        "Pekerjaan sesuai gambar dan spesifikasi",
        "Tagihan diperiksa sebelum dibayar",
        "Kendala diselesaikan sebelum membesar",
        "Dokumentasi proyek tertata rapi",
      ],
      gambar: gambarManfaat("Insinyur berhelm memeriksa lokasi proyek"),
    },
    faq: [
      {
        tanya: "Apakah layanan ini hanya untuk proyek besar?",
        jawab:
          "Tidak. Rumah tinggal pun terbantu, terutama bila Anda tidak punya waktu atau latar belakang teknis untuk mengawasi sendiri.",
      },
      {
        tanya: "Seberapa sering manajer proyek datang ke lokasi?",
        jawab:
          "Frekuensi disepakati di awal, umumnya satu sampai tiga kali seminggu, ditambah kunjungan pada tahap kritis seperti pengecoran.",
      },
      {
        tanya: "Apakah Anda bisa mengawasi kontraktor lain?",
        jawab:
          "Bisa. Kami bekerja sebagai pihak independen dan melaporkan temuan kepada Anda, bukan kepada kontraktor.",
      },
      {
        tanya: "Bagaimana biaya layanannya dihitung?",
        jawab:
          "Biasanya persentase dari nilai pekerjaan atau tarif bulanan tetap, tergantung durasi proyek dan frekuensi kunjungan.",
      },
    ],
  },
  {
    slug: "konsultasi-perizinan",
    judul: "Konsultasi & Perizinan",
    ringkasan:
      "Pendampingan kelayakan lahan, persetujuan bangunan gedung (PBG), dan sertifikat laik fungsi (SLF).",
    ikon: "/img/icon/service_icon_1_6.svg",
    ikonBeranda: "/img/icon/service_icon_4_6.svg",
    gambar: gambarKartu(6, "Pertemuan konsultasi dengan dokumen dan gambar rencana"),
    gambarDetail: gambarDetail("Pembangunan gedung bertingkat saat sore hari"),
    judulDetail: "Izin beres, bangunan tenang.",
    deskripsi: [
      "Sebelum membeli atau membangun di sebuah lahan, kami membantu memeriksa peruntukan, garis sempadan, dan batas ketinggian yang berlaku. Informasi ini mencegah Anda membeli lahan yang tidak bisa dibangun sesuai rencana.",
      "Kami menyiapkan gambar dan dokumen untuk pengurusan persetujuan bangunan gedung (PBG) dan mendampingi proses sampai sertifikat laik fungsi (SLF) terbit setelah bangunan selesai.",
    ],
    keunggulan: keunggulan([
      ["Cek kelayakan lahan", "Peruntukan dan aturan bangunan diperiksa sebelum Anda berkomitmen."],
      ["Dokumen disiapkan lengkap", "Gambar dan berkas disusun sesuai persyaratan daerah."],
      ["Pendampingan sampai terbit", "Kami menindaklanjuti catatan petugas dan merevisi gambar bila perlu."],
    ]),
    paragrafPenutup:
      "Persyaratan berbeda antar daerah dan dapat berubah. Karena itu kami selalu memastikan ketentuan terbaru kepada instansi setempat sebelum menyusun dokumen.",
    manfaat: {
      judul: "Manfaat Pendampingan Perizinan",
      daftar: [
        "Risiko lahan tidak bisa dibangun berkurang",
        "Proses izin lebih cepat dan tertib",
        "Bangunan memenuhi ketentuan yang berlaku",
        "Dokumen siap untuk pembiayaan atau penjualan",
      ],
      gambar: gambarManfaat("Insinyur berhelm memeriksa lokasi proyek"),
    },
    faq: [
      {
        tanya: "Apa bedanya PBG dan SLF?",
        jawab:
          "PBG adalah persetujuan untuk membangun atau mengubah bangunan. SLF diterbitkan setelah bangunan selesai dan dinyatakan layak untuk dipakai.",
      },
      {
        tanya: "Berapa lama pengurusan izin?",
        jawab:
          "Durasinya bergantung pada daerah dan kelengkapan dokumen. Kami memberi perkiraan setelah memeriksa ketentuan setempat.",
      },
      {
        tanya: "Bisakah mengurus izin bangunan yang sudah berdiri?",
        jawab:
          "Bisa, dengan pemeriksaan kondisi bangunan dan penyesuaian dokumen. Hasilnya bergantung pada kesesuaian bangunan terhadap aturan yang berlaku.",
      },
      {
        tanya: "Apakah biaya izin sudah termasuk layanan Anda?",
        jawab:
          "Biaya jasa kami terpisah dari retribusi dan biaya resmi instansi. Keduanya dirinci dalam penawaran agar tidak ada kejutan.",
      },
    ],
  },
];

export function getLayanan(slug: string): Layanan | undefined {
  return layanan.find((item) => item.slug === slug);
}

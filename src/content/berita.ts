import type { Gambar } from "./tipe";

export type BlokArtikel =
  | { jenis: "paragraf"; teks: string }
  | { jenis: "subjudul"; teks: string }
  | { jenis: "kutipan"; teks: string; sumber: string }
  | { jenis: "galeri"; gambar: Gambar[] };

export type Berita = {
  slug: string;
  judul: string;
  ringkasan: string;
  penulis: string;
  tanggal: string;
  kategori: string;
  tag: string[];
  gambar: Gambar;
  gambarBesar: Gambar;
  gambarKecil: Gambar;
  isi: BlokArtikel[];
};

type DataBerita = Omit<Berita, "gambarKecil">;

function kartu(n: number, alt: string): Gambar {
  return { src: `/img/blog/blog_1_${n}.jpg`, lebar: 410, tinggi: 300, alt };
}

function besar(n: number, alt: string): Gambar {
  return { src: `/img/blog/blog-s-1-${n}.jpg`, lebar: 850, tinggi: 500, alt };
}

function galeri(altSatu: string, altDua: string): BlokArtikel {
  return {
    jenis: "galeri",
    gambar: [
      { src: "/img/blog/blog-details-1.jpg", lebar: 370, tinggi: 250, alt: altSatu },
      { src: "/img/blog/blog-details-2.jpg", lebar: 370, tinggi: 250, alt: altDua },
    ],
  };
}

const dataBerita: DataBerita[] = [
  {
    slug: "tahapan-membangun-rumah",
    judul: "Tahapan membangun rumah dari desain sampai serah terima.",
    ringkasan:
      "Gambaran urutan kerja membangun rumah, supaya Anda tahu apa yang terjadi dan kapan harus mengambil keputusan.",
    penulis: "Ayu Lestari",
    tanggal: "2026-03-12",
    kategori: "Panduan",
    tag: ["Rumah", "Proses", "Konstruksi"],
    gambar: kartu(1, "Rumah yang sedang dibangun dengan rangka dan dinding bata"),
    gambarBesar: besar(1, "Rumah yang sedang dibangun dengan rangka dan dinding bata"),
    isi: [
      {
        jenis: "paragraf",
        teks: "Membangun rumah terasa rumit karena banyak keputusan datang bersamaan. Kabar baiknya, urutannya bisa dipetakan: konsep dan denah, gambar kerja, pengurusan izin, pekerjaan tanah dan pondasi, struktur, arsitektur dan finishing, lalu serah terima dan masa pemeliharaan.",
      },
      {
        jenis: "paragraf",
        teks: "Keputusan terbesar ada di awal. Denah, jumlah lantai, dan pilihan struktur menentukan sebagian besar biaya. Mengubahnya setelah pondasi dicor jauh lebih mahal daripada mengubahnya di atas kertas.",
      },
      {
        jenis: "kutipan",
        teks: "Waktu terbaik untuk berubah pikiran adalah saat masih berupa gambar, bukan saat sudah berupa dinding.",
        sumber: "Sari Wulandari",
      },
      galeri("Arsitek memegang gambar rencana di lokasi", "Arsitek berdiskusi dengan klien di atas gambar"),
      { jenis: "subjudul", teks: "Apa yang perlu Anda siapkan" },
      {
        jenis: "paragraf",
        teks: "Siapkan sertifikat lahan, perkiraan anggaran, dan daftar kebutuhan ruang. Semakin jelas kebiasaan penghuni, misalnya jumlah anggota keluarga atau kebutuhan ruang kerja, semakin tepat desain yang bisa kami usulkan.",
      },
    ],
  },
  {
    slug: "menghitung-rencana-anggaran-biaya",
    judul: "Cara menghitung rencana anggaran biaya rumah.",
    ringkasan:
      "Komponen rencana anggaran biaya (RAB) dan cara membacanya agar tidak ada kejutan di tengah pembangunan.",
    penulis: "Hendra Gunawan",
    tanggal: "2026-04-02",
    kategori: "Biaya",
    tag: ["Biaya", "RAB", "Perencanaan"],
    gambar: kartu(2, "Kalkulator dan gambar kerja di atas meja"),
    gambarBesar: besar(2, "Kalkulator dan gambar kerja di atas meja"),
    isi: [
      {
        jenis: "paragraf",
        teks: "RAB disusun dari volume tiap pekerjaan dikalikan harga satuannya. Volume dihitung dari gambar kerja, sedangkan harga satuan memuat upah, material, dan alat. Karena itu RAB yang akurat hanya bisa dibuat dari gambar yang sudah lengkap.",
      },
      {
        jenis: "paragraf",
        teks: "Perkiraan harga per meter persegi berguna untuk gambaran awal, tetapi tidak bisa dijadikan dasar kontrak. Dua rumah seluas sama bisa berbeda jauh biayanya karena finishing, bentuk atap, dan kondisi tanah.",
      },
      { jenis: "subjudul", teks: "Sisihkan dana cadangan" },
      {
        jenis: "paragraf",
        teks: "Kami menyarankan cadangan sekitar sepuluh persen dari total biaya untuk pekerjaan tambahan yang baru terlihat di lapangan, seperti tanah yang perlu perbaikan lebih dalam dari perkiraan.",
      },
    ],
  },
  {
    slug: "mengurus-pbg-dan-slf",
    judul: "Mengurus PBG dan SLF: panduan singkat untuk pemilik bangunan.",
    ringkasan:
      "Apa itu PBG dan SLF, kapan masing-masing dibutuhkan, dan dokumen yang sebaiknya disiapkan sejak awal.",
    penulis: "Rizki Ramadhan",
    tanggal: "2026-05-20",
    kategori: "Perizinan",
    tag: ["PBG", "SLF", "Perizinan"],
    gambar: kartu(3, "Map dokumen izin bersama denah rumah"),
    gambarBesar: besar(3, "Map dokumen izin bersama denah rumah"),
    isi: [
      {
        jenis: "paragraf",
        teks: "Persetujuan Bangunan Gedung (PBG) adalah persetujuan dari pemerintah daerah untuk membangun atau mengubah bangunan, menggantikan istilah lama IMB. Sertifikat Laik Fungsi (SLF) diterbitkan setelah bangunan selesai dan dinyatakan layak dipakai.",
      },
      {
        jenis: "paragraf",
        teks: "Persyaratan dan alur pengurusan dapat berbeda antar daerah, jadi kami selalu memeriksa ketentuan setempat di awal proyek. Dokumen yang hampir selalu diminta antara lain bukti kepemilikan lahan, gambar rencana arsitektur dan struktur, serta data pemohon.",
      },
      { jenis: "subjudul", teks: "Mulai dari gambar yang lengkap" },
      {
        jenis: "paragraf",
        teks: "Pengurusan izin paling lancar bila gambar sudah sesuai standar sejak awal. Gambar yang harus direvisi berulang kali adalah penyebab terbesar keterlambatan.",
      },
    ],
  },
  {
    slug: "bata-ringan-atau-bata-merah",
    judul: "Bata ringan atau bata merah: mana yang cocok untuk rumah Anda?",
    ringkasan:
      "Perbandingan praktis kedua material dinding dari sisi kecepatan, biaya, bobot, dan kenyamanan.",
    penulis: "Dimas Prakoso",
    tanggal: "2026-06-18",
    kategori: "Material",
    tag: ["Material", "Dinding", "Biaya"],
    gambar: kartu(4, "Tumpukan bata di lokasi pembangunan"),
    gambarBesar: besar(4, "Tumpukan bata di lokasi pembangunan"),
    isi: [
      {
        jenis: "paragraf",
        teks: "Bata ringan dipasang lebih cepat dan memberi bobot lebih kecil pada struktur, sehingga bisa menghemat pondasi dan waktu. Bata merah lebih tahan terhadap beban gantung dan umumnya lebih mudah dipasangi paku atau angkur.",
      },
      {
        jenis: "paragraf",
        teks: "Dari sisi kenyamanan, bata ringan cenderung lebih baik menahan panas. Namun hasilnya sangat bergantung pada mutu pemasangan, terutama perekat dan sambungan pada kolom.",
      },
      { jenis: "subjudul", teks: "Kapan memilih yang mana" },
      {
        jenis: "paragraf",
        teks: "Untuk rumah bertingkat dengan struktur terbatas, bata ringan sering menjadi pilihan masuk akal. Untuk dinding yang akan memikul banyak beban atau berada di area lembap, bata merah dengan plesteran yang baik masih sangat layak.",
      },
    ],
  },
  {
    slug: "tips-renovasi-tanpa-pusing",
    judul: "Tips renovasi tanpa bikin pusing.",
    ringkasan:
      "Langkah sederhana menyiapkan renovasi: memeriksa kondisi bangunan, menetapkan prioritas, dan menjaga anggaran.",
    penulis: "Maya Anggraini",
    tanggal: "2026-08-06",
    kategori: "Renovasi",
    tag: ["Renovasi", "Interior", "Tips"],
    gambar: kartu(5, "Ruangan yang sedang direnovasi dan dicat"),
    gambarBesar: besar(5, "Ruangan yang sedang direnovasi dan dicat"),
    isi: [
      {
        jenis: "paragraf",
        teks: "Renovasi sering lebih sulit diperkirakan daripada membangun baru, karena kondisi di balik dinding baru terlihat setelah pembongkaran. Karena itu, pemeriksaan awal oleh tenaga ahli sangat membantu.",
      },
      {
        jenis: "paragraf",
        teks: "Tentukan prioritas: apa yang harus diperbaiki karena menyangkut keselamatan dan kebocoran, apa yang dilakukan agar nyaman, dan apa yang sekadar mempercantik. Urutan itu membantu bila anggaran perlu dipangkas.",
      },
      { jenis: "subjudul", teks: "Jaga agar tetap tinggal di rumah bila memungkinkan" },
      {
        jenis: "paragraf",
        teks: "Pekerjaan bisa dibagi per ruangan agar penghuni tetap memakai sebagian rumah. Pekerjaan berdebu seperti pembongkaran dan pemasangan keramik sebaiknya dijadwalkan beruntun di awal.",
      },
    ],
  },
  {
    slug: "desain-rumah-tropis-hemat-energi",
    judul: "Desain rumah tropis yang sejuk dan hemat energi.",
    ringkasan:
      "Prinsip desain sederhana yang membuat rumah lebih sejuk di iklim tropis tanpa bergantung pada pendingin ruangan.",
    penulis: "Sari Wulandari",
    tanggal: "2026-10-09",
    kategori: "Desain",
    tag: ["Desain", "Tropis", "Energi"],
    gambar: kartu(6, "Rumah tropis dengan jendela besar dan tanaman hijau"),
    gambarBesar: besar(6, "Rumah tropis dengan jendela besar dan tanaman hijau"),
    isi: [
      {
        jenis: "paragraf",
        teks: "Di iklim tropis, tiga hal paling menentukan kenyamanan: arah bangunan terhadap matahari, aliran udara, dan peneduh. Bukaan di dua sisi yang berhadapan membuat udara bergerak, sedangkan teritisan lebar menahan sinar matahari dan hujan.",
      },
      {
        jenis: "paragraf",
        teks: "Atap yang tinggi dengan ventilasi di bawah rabung membuang panas yang terperangkap. Tanaman di sisi barat dan taman dalam membantu menurunkan suhu sekitar bangunan.",
      },
      { jenis: "subjudul", teks: "Mulai dari arah bangunan" },
      {
        jenis: "paragraf",
        teks: "Bila lahan memungkinkan, letakkan sisi panjang bangunan menghadap utara dan selatan agar dinding yang terkena matahari sore sekecil mungkin. Keputusan ini tidak menambah biaya, tetapi manfaatnya terasa seumur bangunan.",
      },
    ],
  },
];

function lengkapi(data: DataBerita, indeks: number): Berita {
  return {
    ...data,
    gambarKecil: {
      src: `/img/blog/recent-post-1-${indeks + 1}.png`,
      lebar: 80,
      tinggi: 80,
      alt: data.judul,
    },
  };
}

export const berita: Berita[] = dataBerita.map(lengkapi);

const formatTanggalId = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatTanggal(tanggalIso: string): string {
  return formatTanggalId.format(new Date(`${tanggalIso}T00:00:00Z`));
}

export function getBerita(slug: string): Berita | undefined {
  return berita.find((item) => item.slug === slug);
}

export const beritaTerbaru: Berita[] = [...berita].sort((a, b) =>
  b.tanggal.localeCompare(a.tanggal),
);

export const kategoriBerita: { nama: string; jumlah: number }[] = Object.entries(
  berita.reduce<Record<string, number>>((hasil, item) => {
    hasil[item.kategori] = (hasil[item.kategori] ?? 0) + 1;
    return hasil;
  }, {}),
).map(([nama, jumlah]) => ({ nama, jumlah }));

export const semuaTagBerita: string[] = [...new Set(berita.flatMap((item) => item.tag))];

export function cariBerita({
  cari,
  kategori,
}: {
  cari?: string;
  kategori?: string;
}): Berita[] {
  const kata = cari?.trim().toLowerCase();
  return beritaTerbaru.filter((item) => {
    if (kategori && item.kategori !== kategori) return false;
    if (!kata) return true;
    return [item.judul, item.ringkasan, item.kategori, ...item.tag].some((teks) =>
      teks.toLowerCase().includes(kata),
    );
  });
}

export function getBeritaBersebelahan(slug: string): { sebelumnya: Berita; berikutnya: Berita } {
  const indeks = Math.max(
    0,
    berita.findIndex((item) => item.slug === slug),
  );
  return {
    sebelumnya: berita[(indeks - 1 + berita.length) % berita.length],
    berikutnya: berita[(indeks + 1) % berita.length],
  };
}

export const jenisLayanan = [
  { value: "rumah-tinggal", label: "Rumah Tinggal" },
  { value: "ruko-komersial", label: "Ruko & Bangunan Komersial" },
  { value: "gedung", label: "Gedung & Perkantoran" },
  { value: "renovasi", label: "Renovasi & Perbaikan" },
  { value: "interior", label: "Desain Interior" },
  { value: "konsultasi", label: "Konsultasi & Perizinan" },
  { value: "lainnya", label: "Lainnya / belum tahu" },
] as const;

export type JenisLayanan = (typeof jenisLayanan)[number]["value"];

export const kontakHalaman = {
  panelJudul: "Hubungi Kami",
  ikutiKami: "Ikuti Kami",
  formJudul: "Ceritakan Rencana Bangunan Anda",
  formDeskripsi:
    "Isi formulir ini untuk konsultasi awal, meminta penawaran desain dan bangun, atau menjadwalkan survei lokasi bersama tim kami.",
  peta: {
    judul: "Peta lokasi kantor Bangun Cipta",
  },
} as const;

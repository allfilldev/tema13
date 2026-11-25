export const siteConfig = {
  name: "Bangun Cipta",
  tagline: "Arsitek & Kontraktor",
  homeTitle: "Bangun Cipta - Arsitek & Kontraktor Rumah, Ruko, dan Gedung",
  themeColor: "#0162ca",
  description:
    "Bangun Cipta adalah arsitek dan kontraktor yang merancang dan membangun rumah, ruko, dan gedung dengan anggaran jelas, jadwal tepat, dan kualitas terjaga.",
  language: "id",
  locale: "id_ID",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    phone: "+62 21 5088 1234",
    phoneHref: "tel:+622150881234",
    email: "info@banguncipta.co.id",
    emailHref: "mailto:info@banguncipta.co.id",
    address: "Jl. Jenderal Sudirman Kav. 52-53, Jakarta Selatan 12190",
    hours: "Senin-Jumat: 09.00-17.00 WIB",
  },
  social: {
    facebook: "https://www.facebook.com/",
    twitter: "https://www.twitter.com/",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
} as const;

export const mainNav = [
  { href: "/", label: "Beranda" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/layanan", label: "Layanan" },
  { href: "/proyek", label: "Proyek" },
  { href: "/tim", label: "Tim" },
  { href: "/berita", label: "Berita" },
  { href: "/kontak", label: "Kontak" },
] as const;

export const sitePages = [
  { path: "/", title: "Beranda", description: siteConfig.description },
  {
    path: "/tentang-kami",
    title: "Tentang Kami",
    description:
      "Kenali Bangun Cipta: perjalanan, nilai, dan tim arsitek serta insinyur yang membantu Anda membangun dengan tenang.",
  },
  {
    path: "/layanan",
    title: "Layanan",
    description:
      "Layanan Bangun Cipta: desain arsitektur, konstruksi, desain interior, renovasi, manajemen proyek, dan perizinan bangunan.",
  },
  {
    path: "/proyek",
    title: "Proyek",
    description:
      "Portofolio rumah tinggal, bangunan komersial, renovasi, dan interior yang telah dikerjakan Bangun Cipta.",
  },
  {
    path: "/tim",
    title: "Tim",
    description:
      "Arsitek, insinyur, dan manajer proyek berpengalaman di balik karya Bangun Cipta.",
  },
  {
    path: "/berita",
    title: "Berita",
    description:
      "Artikel, tips, dan kabar terbaru seputar desain, biaya, material, dan perizinan bangunan dari tim Bangun Cipta.",
  },
  {
    path: "/kontak",
    title: "Kontak",
    description:
      "Hubungi Bangun Cipta untuk konsultasi desain dan bangun, permintaan penawaran, survei lokasi, atau pertanyaan proyek.",
  },
] as const;

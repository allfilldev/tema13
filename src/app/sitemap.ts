import type { MetadataRoute } from "next";
import { berita } from "@/content/berita";
import { layanan } from "@/content/layanan";
import { proyek } from "@/content/proyek";
import { tim } from "@/content/tim";
import { sitePages } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

const halamanDetail = [
  ...layanan.map((item) => `/layanan/${item.slug}`),
  ...proyek.map((item) => `/proyek/${item.slug}`),
  ...tim.map((item) => `/tim/${item.slug}`),
  ...berita.map((item) => `/berita/${item.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...sitePages.map((page) => page.path), ...halamanDetail].map(
    (path) => ({ url: absoluteUrl(path) }),
  );
}

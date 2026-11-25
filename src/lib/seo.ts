import type { Metadata } from "next";
import { siteConfig, sitePages } from "@/config/site";
import type { Gambar } from "@/content/tipe";

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Gambar OG bawaan (dibuat oleh `src/app/og/route.tsx`) untuk halaman tanpa foto sendiri. */
export const ogImage = {
  url: "/og",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} - ${siteConfig.tagline}`,
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: Gambar;
  type?: "website" | "article";
};

/** Metadata satu halaman: canonical, Open Graph, dan Twitter dari satu sumber. Tanpa `image`, gambar OG memakai `ogImage`. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
}: PageMetadataInput): Metadata {
  const images = image
    ? [{ url: image.src, width: image.lebar, height: image.tinggi, alt: image.alt }]
    : [ogImage];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: path,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Metadata halaman statis yang terdaftar di `sitePages`; beranda memakai judul absolut tanpa akhiran nama situs. */
export function staticPageMetadata(path: (typeof sitePages)[number]["path"]): Metadata {
  const page = sitePages.find((item) => item.path === path)!;
  if (path !== "/") return pageMetadata({ title: page.title, description: page.description, path });

  return {
    ...pageMetadata({ title: siteConfig.homeTitle, description: page.description, path }),
    title: { absolute: siteConfig.homeTitle },
  };
}

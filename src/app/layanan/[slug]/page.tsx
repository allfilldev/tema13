import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/shared/container";
import { ServiceDetailContent } from "@/components/service/service-detail-content";
import { ServiceSidebar } from "@/components/service/service-sidebar";
import { siteConfig } from "@/config/site";
import { getLayanan, layanan } from "@/content/layanan";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return layanan.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/layanan/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getLayanan(slug);
  if (!item) return {};

  return pageMetadata({
    title: item.judul,
    description: item.ringkasan,
    path: `/layanan/${item.slug}`,
    image: item.gambarDetail,
  });
}

export default async function DetailLayanan({ params }: PageProps<"/layanan/[slug]">) {
  const { slug } = await params;
  const item = getLayanan(slug);
  if (!item) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: item.judul,
          description: item.ringkasan,
          url: absoluteUrl(`/layanan/${item.slug}`),
          image: absoluteUrl(item.gambarDetail.src),
          provider: { "@type": "Organization", name: siteConfig.name },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: item.faq.map((tanya) => ({
            "@type": "Question",
            name: tanya.tanya,
            acceptedAnswer: { "@type": "Answer", text: tanya.jawab },
          })),
        }}
      />
      <PageHero
        title={item.judul}
        trail={[{ label: "Layanan", href: "/layanan" }, { label: item.judul }]}
      />
      <section className="space-section">
        <Container>
          <div className="grid grid-cols-12 gap-x-6 2xl:gap-x-10">
            <div className="col-span-12 lg:order-2 lg:col-span-8">
              <ServiceDetailContent layanan={item} />
            </div>
            <div className="col-span-12 lg:order-1 lg:col-span-4">
              <ServiceSidebar layanan={layanan} activeSlug={item.slug} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

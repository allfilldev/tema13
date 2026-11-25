import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { AboutHighlightsSection } from "@/components/sections/about-highlights-section";
import { ConsultancySection } from "@/components/sections/consultancy-section";
import { CtaContactSection } from "@/components/sections/cta-contact-section";
import { TeamCarouselSection } from "@/components/sections/team-carousel-section";
import { TestimonialBoxedSection } from "@/components/sections/testimonial-boxed-section";
import { siteConfig } from "@/config/site";
import {
  ajakanTentang,
  keunggulanPerusahaan,
  konsultasi,
  testimoniTentang,
} from "@/content/tentang";
import { testimoni } from "@/content/testimoni";
import { tim, timBagian } from "@/content/tim";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali Bangun Cipta: perjalanan, nilai, dan tim arsitek serta insinyur yang membantu Anda membangun dengan tenang.",
  alternates: { canonical: "/tentang-kami" },
};

export default function TentangKami() {
  return (
    <>
      <PageHero title="Tentang Kami" />
      <AboutHighlightsSection items={keunggulanPerusahaan} href="/layanan" />
      <ConsultancySection data={konsultasi} />
      <CtaContactSection
        data={ajakanTentang}
        telepon={siteConfig.contact.phone}
        teleponHref={siteConfig.contact.phoneHref}
      />
      <TeamCarouselSection data={timBagian} items={tim} />
      <TestimonialBoxedSection data={testimoniTentang} items={testimoni} />
    </>
  );
}

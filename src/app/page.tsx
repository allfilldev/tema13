import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about-section";
import { BlogSection } from "@/components/sections/blog-section";
import { BrandSection } from "@/components/sections/brand-section";
import { CounterSection } from "@/components/sections/counter-section";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectCarouselSection } from "@/components/sections/project-carousel-section";
import { ServiceShowcaseSection } from "@/components/sections/service-showcase-section";
import { TestimonialSection } from "@/components/sections/testimonial-section";
import { VideoCtaSection } from "@/components/sections/video-cta-section";
import { WhyUsSection } from "@/components/sections/why-us-section";
import { siteConfig } from "@/config/site";
import {
  ajakanHubungi,
  ajakanVideo,
  beritaBagian,
  heroSlides,
  layananUnggulan,
  mengapaKami,
  mitra,
  proyekBagian,
  statistik,
  tentang,
  testimoniBagian,
  videoPerkenalan,
} from "@/content/beranda";
import { berita } from "@/content/berita";
import { layanan } from "@/content/layanan";
import { proyek } from "@/content/proyek";
import { testimoni } from "@/content/testimoni";

export const metadata: Metadata = {
  title: { absolute: "Bangun Cipta - Arsitek & Kontraktor Rumah, Ruko, dan Gedung" },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function Beranda() {
  return (
    <>
      <HeroSection slides={heroSlides} />
      <AboutSection data={tentang} video={videoPerkenalan} />
      <CounterSection items={statistik} />
      <ServiceShowcaseSection
        data={layananUnggulan}
        items={layanan.slice(0, layananUnggulan.jumlah)}
      />
      <WhyUsSection data={mengapaKami} />
      <CtaBannerSection
        data={ajakanHubungi}
        telepon={siteConfig.contact.phone}
        teleponHref={siteConfig.contact.phoneHref}
        email={siteConfig.contact.email}
        emailHref={siteConfig.contact.emailHref}
      />
      <VideoCtaSection data={ajakanVideo} video={videoPerkenalan} />
      <TestimonialSection data={testimoniBagian} items={testimoni} />
      <ProjectCarouselSection data={proyekBagian} items={proyek} />
      <BrandSection data={mitra} />
      <BlogSection data={beritaBagian} items={berita.slice(0, beritaBagian.jumlah)} />
    </>
  );
}

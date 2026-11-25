import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { FactCounterSection } from "@/components/sections/fact-counter-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ServiceCardsSection } from "@/components/sections/service-cards-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";
import {
  alasanMemilih,
  daftarLayanan,
  paketHarga,
  statistikLayanan,
} from "@/content/halaman-layanan";
import { videoPerkenalan } from "@/content/beranda";
import { layanan } from "@/content/layanan";
import { staticPageMetadata } from "@/lib/seo";

export const metadata: Metadata = staticPageMetadata("/layanan");

export default function Layanan() {
  return (
    <>
      <PageHero title="Layanan" />
      <ServiceCardsSection data={daftarLayanan} items={layanan} />
      <WhyChooseSection data={alasanMemilih} video={videoPerkenalan} />
      <FactCounterSection items={statistikLayanan} />
      <PricingSection data={paketHarga} />
    </>
  );
}

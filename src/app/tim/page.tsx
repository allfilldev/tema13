import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { TeamGridSection } from "@/components/sections/team-grid-section";
import { tim } from "@/content/tim";
import { staticPageMetadata } from "@/lib/seo";

export const metadata: Metadata = staticPageMetadata("/tim");

export default function Tim() {
  return (
    <>
      <PageHero title="Tim Kami" trail={[{ label: "Tim" }]} />
      <TeamGridSection items={tim} />
    </>
  );
}

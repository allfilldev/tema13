import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { TeamGridSection } from "@/components/sections/team-grid-section";
import { tim } from "@/content/tim";

export const metadata: Metadata = {
  title: "Tim",
  description: "Arsitek, insinyur, dan manajer proyek berpengalaman di balik karya Bangun Cipta.",
  alternates: { canonical: "/tim" },
};

export default function Tim() {
  return (
    <>
      <PageHero title="Tim Kami" trail={[{ label: "Tim" }]} />
      <TeamGridSection items={tim} />
    </>
  );
}

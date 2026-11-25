import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { VideoPopupButton } from "@/components/shared/video-popup-button";
import { Button } from "@/components/ui/button";
import type { AjakanVideoData } from "@/content/beranda";

type VideoCtaSectionProps = {
  data: AjakanVideoData;
  video: { src: string; judul: string };
};

export function VideoCtaSection({ data, video }: VideoCtaSectionProps) {
  return (
    <section className="relative z-2 bg-[url('/img/bg/video-cta.jpg')] bg-cover bg-fixed bg-center bg-no-repeat pt-[130px] pb-[120px] before:absolute before:inset-0 before:z-1 before:bg-white/75 before:content-[''] max-lg:pt-[210px] max-lg:pb-16">
      <Container className="relative z-2">
        <div className="grid grid-cols-12 gap-x-6">
          <div className="col-span-12 lg:col-span-8">
            <SectionTitle
              subtitle={data.subjudul}
              title={data.judul}
              className="mb-0 max-lg:mb-0 max-lg:text-center"
              titleClassName="-mb-[0.25em] text-[48px] leading-[1.1] max-xl:text-[42px] max-lg:text-[36px] max-sm:text-[28px]"
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 max-lg:justify-center">
              <Button asChild variant="theme" size="th" className="mt-0">
                <Link href={data.tombol.href}>
                  {data.tombol.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="col-span-12 mt-8 self-center text-center lg:col-span-3 lg:mt-0 lg:text-right">
            <VideoPopupButton src={video.src} title={video.judul} variant="square" />
          </div>
        </div>
      </Container>
    </section>
  );
}

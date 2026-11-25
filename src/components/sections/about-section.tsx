import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Checklist } from "@/components/shared/checklist";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { SkillBar } from "@/components/shared/skill-bar";
import { VideoPopupButton } from "@/components/shared/video-popup-button";
import { Button } from "@/components/ui/button";
import type { TentangData } from "@/content/beranda";

type AboutSectionProps = {
  data: TentangData;
  video: { src: string; judul: string };
};

export function AboutSection({ data, video }: AboutSectionProps) {
  const { gambar1, gambar2, gambarKecil, profil } = data;

  return (
    <section className="space-section overflow-hidden">
      <Container>
        <div className="grid grid-cols-12 items-center justify-between gap-x-6">
          <div className="col-span-12 max-lg:mb-10 lg:col-span-6 2xl:col-span-7">
            <div className="relative z-2 inline-block pr-[201px] pb-[58px] max-xl:pr-[50px] max-xl:pb-[230px] max-lg:block max-lg:pb-[50px] max-md:pb-[200px]">
              <div className="relative inline-block after:absolute after:top-[30px] after:-right-10 after:h-[190px] after:w-2.5 after:animate-jump after:bg-primary after:content-['']">
                <Image
                  src={gambar1.src}
                  alt={gambar1.alt}
                  width={gambar1.lebar}
                  height={gambar1.tinggi}
                  sizes="(min-width: 1400px) 501px, 70vw"
                  className="h-auto max-w-full"
                />
              </div>
              <div className="absolute right-0 bottom-0">
                <Image
                  src={gambar2.src}
                  alt={gambar2.alt}
                  width={gambar2.lebar}
                  height={gambar2.tinggi}
                  sizes="(min-width: 1400px) 350px, 45vw"
                  className="h-auto max-w-full"
                />
                <VideoPopupButton
                  src={video.src}
                  title={video.judul}
                  variant="square-static"
                  className="absolute top-0 left-0 -translate-x-full -translate-y-full"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-[38px] -left-9 -z-1 animate-jump max-xl:left-0 max-lg:bottom-2.5"
              >
                <Image src="/img/shape/dots.png" alt="" width={276} height={276} />
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 2xl:col-span-5">
            <SectionTitle
              subtitle={data.subjudul}
              title={data.judul}
              className="mb-[30px] max-lg:mb-[30px]"
            />
            <p className="-mt-1 mb-[30px]">{data.paragraf}</p>
            <div className="flex flex-wrap items-center gap-x-6 min-[1399px]:gap-x-[30px]">
              <div className="max-sm:mb-6 max-sm:w-full">
                <Image
                  src={gambarKecil.src}
                  alt={gambarKecil.alt}
                  width={gambarKecil.lebar}
                  height={gambarKecil.tinggi}
                />
              </div>
              <div className="max-sm:w-full">
                <Checklist items={data.daftar} />
              </div>
            </div>
            <SkillBar
              label={data.keterampilan.label}
              value={data.keterampilan.nilai}
              className="mt-[30px]"
            />
            <div className="mt-[50px] flex flex-wrap items-center gap-x-[35px] gap-y-5">
              <Button asChild variant="theme" size="th">
                <Link href={data.tombol.href}>
                  {data.tombol.label}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <div className="inline-flex items-center gap-5">
                <Image
                  src={profil.foto.src}
                  alt={profil.foto.alt}
                  width={profil.foto.lebar}
                  height={profil.foto.tinggi}
                  className="rounded-full"
                />
                <div className="flex-1">
                  <h3 className="mb-0 text-[20px] leading-[30px] font-bold text-title">
                    {profil.nama}
                  </h3>
                  <span className="font-heading text-sm leading-6 font-medium text-foreground">
                    {profil.jabatan}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

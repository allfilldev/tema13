import Image from "next/image";
import { PrevNextNav } from "@/components/shared/prev-next-nav";
import { ProjectInfoBar } from "@/components/project/project-info-bar";
import { Container } from "@/components/shared/container";
import type { Proyek } from "@/content/proyek";
import { formatTanggalPanjang } from "@/lib/format-tanggal";

type ProjectDetailsSectionProps = {
  proyek: Proyek;
  sebelumnya: Proyek;
  berikutnya: Proyek;
};

export function ProjectDetailsSection({
  proyek,
  sebelumnya,
  berikutnya,
}: ProjectDetailsSectionProps) {
  const { gambarUtama, gambarSamping } = proyek;

  return (
    <section className="space-section">
      <Container>
        <div className="relative">
          <div className="grid gap-6 lg:grid-cols-3">
            <Image
              src={gambarUtama.src}
              alt={gambarUtama.alt}
              width={gambarUtama.lebar}
              height={gambarUtama.tinggi}
              priority
              sizes="(min-width: 992px) 66vw, 100vw"
              className="h-auto w-full lg:col-span-2"
            />
            <Image
              src={gambarSamping.src}
              alt={gambarSamping.alt}
              width={gambarSamping.lebar}
              height={gambarSamping.tinggi}
              sizes="33vw"
              className="h-auto w-full max-lg:hidden"
            />
          </div>
          <ProjectInfoBar
            items={[
              { label: "Klien:", value: proyek.klien },
              { label: "Kategori:", value: proyek.kategori },
              { label: "Tanggal:", value: formatTanggalPanjang(proyek.tanggal) },
              { label: "Lokasi:", value: proyek.lokasi },
            ]}
          />
        </div>

        <div className="copy-compact mt-5">
          <h2 className="mb-3 text-[30px] leading-[1.278] max-md:text-[26px]">{proyek.judul}</h2>
          {proyek.deskripsi.map((teks) => (
            <p key={teks}>{teks}</p>
          ))}
          <ul className="mt-3 mb-0 grid list-none gap-x-6 gap-y-5 p-0 sm:grid-cols-3">
            {proyek.galeri.map((gambar) => (
              <li key={gambar.src}>
                <Image
                  src={gambar.src}
                  alt={gambar.alt}
                  width={gambar.lebar}
                  height={gambar.tinggi}
                  sizes="(min-width: 576px) 33vw, 100vw"
                  className="h-auto w-full"
                />
              </li>
            ))}
          </ul>
          <h3 className="mt-6 mb-2.5 text-2xl max-md:text-[22px]">Ringkasan Proyek</h3>
          {proyek.rangkuman.map((teks) => (
            <p key={teks} className="last:mb-0">
              {teks}
            </p>
          ))}
        </div>

        <PrevNextNav
          sebelumnya={{
            href: `/proyek/${sebelumnya.slug}`,
            label: sebelumnya.judul,
            gambar: sebelumnya.gambarNavigasi,
          }}
          berikutnya={{
            href: `/proyek/${berikutnya.slug}`,
            label: berikutnya.judul,
            gambar: berikutnya.gambarNavigasi,
          }}
          indeksHref="/proyek"
          indeksLabel="Semua proyek"
        />
      </Container>
    </section>
  );
}

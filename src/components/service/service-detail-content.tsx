import Image from "next/image";
import { BenefitCard } from "@/components/cards/benefit-card";
import { Checklist } from "@/components/shared/checklist";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import type { Layanan } from "@/content/layanan";

type ServiceDetailContentProps = {
  layanan: Layanan;
};

export function ServiceDetailContent({ layanan }: ServiceDetailContentProps) {
  const { gambarDetail, manfaat } = layanan;

  return (
    <div className="min-[1300px]:mr-4">
      <Image
        src={gambarDetail.src}
        alt={gambarDetail.alt}
        width={gambarDetail.lebar}
        height={gambarDetail.tinggi}
        priority
        sizes="(min-width: 1400px) 850px, (min-width: 992px) 66vw, 100vw"
        className="mb-[30px] h-auto w-full"
      />
      <div>
        <h2 className="h3 mb-[15px] max-lg:text-[32px] max-sm:text-[28px]">
          {layanan.judulDetail}
        </h2>
        <p>{layanan.deskripsi[0]}</p>
        <p className="mb-[30px]">{layanan.deskripsi[1]}</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {layanan.keunggulan.map((item) => (
            <BenefitCard key={item.judul} judul={item.judul} teks={item.teks} ikon={item.ikon} />
          ))}
        </div>
        <p className="mt-10 mb-[35px]">{layanan.paragrafPenutup}</p>
        <div className="mb-10 border-t border-title/10 pt-10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-6 min-[1399px]:gap-x-[30px]">
            <div>
              <h4>{manfaat.judul}</h4>
              <Checklist items={manfaat.daftar} />
            </div>
            <div>
              <Image
                src={manfaat.gambar.src}
                alt={manfaat.gambar.alt}
                width={manfaat.gambar.lebar}
                height={manfaat.gambar.tinggi}
                sizes="410px"
                className="h-auto max-w-full"
              />
            </div>
          </div>
        </div>
        <FaqAccordion items={layanan.faq} />
      </div>
    </div>
  );
}

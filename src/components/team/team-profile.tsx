import Image from "next/image";
import { CircleProgress } from "@/components/shared/circle-progress";
import type { AnggotaTim } from "@/content/tim";

type TeamProfileProps = {
  anggota: AnggotaTim;
};

export function TeamProfile({ anggota }: TeamProfileProps) {
  const { fotoProfil, nama, jabatan, bio, keahlian } = anggota;

  return (
    <div className="space-section-bottom">
      <div className="grid grid-cols-12 justify-between gap-x-6">
        <div className="col-span-12 xl:col-span-6">
          <div className="h-full xl:mr-12">
            <Image
              src={fotoProfil.src}
              alt={fotoProfil.alt}
              width={fotoProfil.lebar}
              height={fotoProfil.tinggi}
              priority
              sizes="(min-width: 1200px) 540px, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="col-span-12 mt-10 xl:col-span-6 xl:mt-0">
          <h2 className="mb-2.5 leading-10">
            {nama}
          </h2>
          <span className="font-heading text-base font-bold text-primary">{jabatan}</span>
          <div className="copy-compact mt-5">
            {bio.map((paragraf) => (
              <p key={paragraf}>{paragraf}</p>
            ))}
          </div>
          <div className="mt-10 bg-smoke p-10 text-center xl:text-left max-sm:px-6">
            <h3 className="h5 mb-[30px]">Keahlian Pribadi</h3>
            <div className="grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-6">
              {keahlian.map((item) => (
                <div key={item.label} className="-mb-[0.3em]">
                  <CircleProgress value={item.nilai} label={item.label} className="mb-[5px]" />
                  <h4 className="mb-0 text-base">{item.label}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

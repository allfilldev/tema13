"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/cards/project-card";
import { FilterTabs } from "@/components/shared/filter-tabs";
import type { Proyek } from "@/content/proyek";

const SEMUA = "semua";

type ProjectFilterGridProps = {
  items: Proyek[];
  kategori: string[];
};

export function ProjectFilterGrid({ items, kategori }: ProjectFilterGridProps) {
  const [aktif, setAktif] = useState(SEMUA);
  const tampil = aktif === SEMUA ? items : items.filter((item) => item.kategori === aktif);

  return (
    <>
      <div className="mb-[30px] text-center">
        <FilterTabs
          label="Saring proyek berdasarkan kategori"
          items={[
            { value: SEMUA, label: "Semua" },
            ...kategori.map((nama) => ({ value: nama, label: nama })),
          ]}
          value={aktif}
          onValueChange={setAktif}
        />
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
        {tampil.map((item) => (
          <li key={item.slug} className="animate-in duration-500 fade-in zoom-in-95">
            <ProjectCard
              judul={item.judul}
              href={`/proyek/${item.slug}`}
              gambar={item.gambarKotak}
              sizes="(min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw"
            />
          </li>
        ))}
      </ul>
    </>
  );
}

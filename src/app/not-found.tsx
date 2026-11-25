import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang Anda cari tidak tersedia di situs Bangun Cipta.",
};

export default function NotFound() {
  return (
    <>
      <PageHero title="Halaman Error" trail={[{ label: "Error 404" }]} />
      <section className="space-section">
        <Container>
          <div className="mb-[50px] text-center">
            <Image
              src="/img/theme-img/error.svg"
              alt="Ilustrasi kesalahan 404: halaman tidak ditemukan"
              width={1200}
              height={467}
              className="mx-auto h-auto w-full max-w-[1200px]"
            />
          </div>
          <div className="text-center">
            <h2 className="mb-5 text-[30px] max-md:text-[26px]">Ups! Halaman Tidak Ditemukan!</h2>
            <p className="mx-auto mb-[50px]">
              Halaman yang Anda cari tidak tersedia. Mungkin sudah dipindahkan atau dihapus.
            </p>
            <Button asChild variant="theme" size="th">
              <Link href="/">
                Kembali ke Beranda
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

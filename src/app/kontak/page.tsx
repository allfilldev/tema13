import { Clock, MapPin, Phone, Mail } from "lucide-react";
import type { Metadata } from "next";
import { ContactInfoPanel } from "@/components/contact/contact-info-panel";
import { ContactMap } from "@/components/contact/contact-map";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";
import { kontakHalaman } from "@/content/kontak";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi Bangun Cipta untuk konsultasi desain dan bangun, permintaan penawaran, survei lokasi, atau pertanyaan proyek.",
  alternates: { canonical: "/kontak" },
};

const { contact } = siteConfig;

export default function HalamanKontak() {
  return (
    <>
      <PageHero title="Kontak" />
      <section className="space-section-top relative z-[1]">
        <Container>
          <div className="grid gap-x-6 gap-y-10 xl:grid-cols-12">
            <div className="xl:col-span-4">
              <ContactInfoPanel
                title={kontakHalaman.panelJudul}
                socialTitle={kontakHalaman.ikutiKami}
                items={[
                  {
                    icon: Phone,
                    title: "Telepon",
                    lines: [{ label: contact.phone, href: contact.phoneHref }],
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    lines: [{ label: contact.email, href: contact.emailHref }],
                  },
                  { icon: MapPin, title: "Lokasi", lines: [{ label: contact.address }] },
                  { icon: Clock, title: "Jam Kerja", lines: [{ label: contact.hours }] },
                ]}
              />
            </div>
            <div className="xl:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
      <ContactMap alamat={contact.address} judul={kontakHalaman.peta.judul} />
    </>
  );
}

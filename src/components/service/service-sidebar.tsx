import { ServiceDownloadWidget, type DokumenUnduhan } from "@/components/service/service-download-widget";
import { ServiceHelpWidget } from "@/components/service/service-help-widget";
import { ServiceMenuWidget } from "@/components/service/service-menu-widget";
import { siteConfig } from "@/config/site";
import type { Layanan } from "@/content/layanan";

type ServiceSidebarProps = {
  layanan: readonly Layanan[];
  activeSlug: string;
  dokumen?: readonly DokumenUnduhan[];
};

export function ServiceSidebar({ layanan, activeSlug, dokumen = [] }: ServiceSidebarProps) {
  const { contact } = siteConfig;

  return (
    <aside aria-label="Menu layanan" className="-mb-2.5 max-lg:pt-[30px] lg:sticky lg:top-24">
      <ServiceMenuWidget
        title="Semua Layanan"
        links={layanan.map((item) => ({ href: `/layanan/${item.slug}`, label: item.judul }))}
        activeHref={`/layanan/${activeSlug}`}
      />
      <ServiceHelpWidget
        title={
          <>
            Butuh Bantuan? <br />
            Bicara dengan ahli
          </>
        }
        label="Hubungi kapan saja"
        telepon={contact.phone}
        teleponHref={contact.phoneHref}
        tombol={{ label: "Hubungi Kami", href: "/kontak" }}
      />
      <ServiceDownloadWidget title="Unduh Brosur" dokumen={dokumen} />
    </aside>
  );
}

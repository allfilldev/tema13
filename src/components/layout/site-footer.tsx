import { mainNav } from "@/config/site";
import { FooterBottomBar } from "@/components/layout/footer-bottom-bar";
import { FooterContactList } from "@/components/layout/footer-contact-list";
import { FooterPostItem } from "@/components/layout/footer-post-item";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { WidgetNavMenu } from "@/components/shared/widget-nav-menu";
import { WidgetTitle } from "@/components/shared/widget-title";

export type FooterLink = { href: string; label: string };

export type FooterPost = {
  href: string;
  title: string;
  date: string;
  image: string;
  alt: string;
};

type SiteFooterProps = {
  services: FooterLink[];
  recentPosts: FooterPost[];
  aboutText?: string;
  legalLinks?: FooterLink[];
};

const defaultAbout =
  "Kami merancang dan membangun rumah, ruko, dan gedung dengan anggaran yang jelas dan jadwal yang ditepati.";

const defaultLegalLinks: FooterLink[] = [
  { href: "/kontak", label: "Privasi" },
  { href: "/kontak", label: "Syarat & Ketentuan" },
  { href: "/tentang-kami", label: "Tentang Kami" },
];

const companyLinks = mainNav.filter((item) => item.href !== "/");

export function SiteFooter({
  services,
  recentPosts,
  aboutText = defaultAbout,
  legalLinks = defaultLegalLinks,
}: SiteFooterProps) {
  return (
    <footer className="relative z-[2] bg-title bg-[url(/img/bg/footer_bg_4.png)] bg-cover bg-center bg-no-repeat">
      <div className="pt-12 pb-4 max-lg:pb-3">
        <Container>
          <div className="-mx-3 flex flex-wrap justify-between">
            <div className="w-full px-3 md:w-1/2 xl:w-1/4">
              <div className="mb-8">
                <div className="mb-5">
                  <SiteLogo />
                </div>
                <p className="-mt-[0.5em] mb-5 border-b border-white/10 pb-5 text-white/80">
                  {aboutText}
                </p>
                <FooterContactList />
              </div>
            </div>

            <div className="w-full px-3 md:w-1/2 xl:w-auto">
              <div className="mb-8 min-w-[126px]">
                <WidgetTitle className="mb-6">Perusahaan</WidgetTitle>
                <nav aria-label="Tautan perusahaan">
                  <WidgetNavMenu links={companyLinks} linkClassName="mb-3 xl:mb-3.5" />
                </nav>
              </div>
            </div>

            <div className="w-full px-3 md:w-1/2 xl:w-1/6">
              <div className="mb-8 min-w-[126px]">
                <WidgetTitle className="mb-6">Layanan</WidgetTitle>
                <nav aria-label="Tautan layanan">
                  <WidgetNavMenu links={services} linkClassName="mb-3 xl:mb-3.5" />
                </nav>
              </div>
            </div>

            <div className="w-full px-3 md:w-1/2 xl:w-1/4">
              <div className="mb-8">
                <WidgetTitle className="mb-6">Postingan Terbaru</WidgetTitle>
                <div>
                  {recentPosts.map((post) => (
                    <FooterPostItem key={post.href} post={post} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <FooterBottomBar legalLinks={legalLinks} />
    </footer>
  );
}

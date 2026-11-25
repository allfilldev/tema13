import { mainNav } from "@/config/site";
import { FooterBottomBar } from "@/components/layout/footer-bottom-bar";
import { FooterContactList } from "@/components/layout/footer-contact-list";
import { FooterPostItem } from "@/components/layout/footer-post-item";
import { NewsletterForm } from "@/components/layout/newsletter-form";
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
      <Container>
        <div className="border-b border-white/10 py-[60px]">
          <div className="-mx-3 flex flex-wrap items-center justify-between">
            <div className="mb-10 w-full px-3 text-center lg:mb-0 lg:w-5/12 lg:text-left xl:w-4/12">
              <h3 className="mb-0 text-white">
                Berlangganan Newsletter Kami, Dapatkan Kabar Terbaru
              </h3>
            </div>
            <div className="w-full px-3 lg:w-1/2">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </Container>

      <div className="pt-20 pb-[47px] max-lg:pb-[30px]">
        <Container>
          <div className="-mx-3 flex flex-wrap justify-between">
            <div className="w-full px-3 md:w-1/2 xl:w-1/4">
              <div className="mb-[50px]">
                <div className="mb-[34px]">
                  <SiteLogo />
                </div>
                <p className="-mt-[0.5em] mb-5 border-b border-white/10 pb-5 text-white/80">
                  {aboutText}
                </p>
                <FooterContactList />
              </div>
            </div>

            <div className="w-full px-3 md:w-1/2 xl:w-auto">
              <div className="mb-[50px] min-w-[126px]">
                <WidgetTitle>Perusahaan</WidgetTitle>
                <nav aria-label="Tautan perusahaan">
                  <WidgetNavMenu links={companyLinks} />
                </nav>
              </div>
            </div>

            <div className="w-full px-3 md:w-1/2 xl:w-1/6">
              <div className="mb-[50px] min-w-[126px]">
                <WidgetTitle>Layanan</WidgetTitle>
                <nav aria-label="Tautan layanan">
                  <WidgetNavMenu links={services} />
                </nav>
              </div>
            </div>

            <div className="w-full px-3 md:w-1/2 xl:w-1/4">
              <div className="mb-[50px]">
                <WidgetTitle>Postingan Terbaru</WidgetTitle>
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

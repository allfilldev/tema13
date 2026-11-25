import { siteConfig, mainNav } from "@/config/site";
import { InfoWrap } from "@/components/shared/info-wrap";
import { SiteLogo } from "@/components/shared/site-logo";
import { SocialLinks } from "@/components/shared/social-links";
import { WidgetNavMenu } from "@/components/shared/widget-nav-menu";
import { WidgetTitle } from "@/components/shared/widget-title";

export function SideMenuContent({
  aboutText = siteConfig.description,
}: {
  aboutText?: string;
}) {
  const { contact } = siteConfig;
  return (
    <>
      <div className="mb-10">
        <div className="mb-6">
          <SiteLogo />
        </div>
        <p className="-mt-[0.5em] mb-[25px] text-white/80">{aboutText}</p>
        <SocialLinks />
      </div>

      <div className="mb-10">
        <WidgetTitle>Informasi</WidgetTitle>
        <div className="max-w-[250px]">
          <InfoWrap text={contact.address} />
          <InfoWrap text={contact.hours} />
          <InfoWrap
            links={[
              { href: contact.phoneHref, label: contact.phone },
              { href: contact.emailHref, label: contact.email },
            ]}
          />
        </div>
      </div>

      <div className="mb-10 min-w-[126px]">
        <WidgetTitle>Perusahaan</WidgetTitle>
        <nav aria-label="Tautan perusahaan">
          <WidgetNavMenu links={mainNav} />
        </nav>
      </div>
    </>
  );
}

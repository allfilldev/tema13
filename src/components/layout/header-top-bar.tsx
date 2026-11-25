import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/container";
import { SocialLinks } from "@/components/shared/social-links";

export function HeaderTopBar({ notice }: { notice: string }) {
  const { contact } = siteConfig;
  return (
    <div className="bg-title py-2 text-white">
      <Container className="flex items-center justify-center md:justify-between">
        <p className="mb-0 text-sm text-white md:text-base">{notice}</p>

        <div className="hidden items-center justify-between gap-8 md:flex">
          <ul className="m-0 flex list-none items-center p-0 text-sm leading-[26px]">
            <li className="mr-4 hidden items-center border-r border-white/20 pr-5 lg:flex">
              <Phone aria-hidden className="mr-2.5 size-[14px] max-lg:size-[15px]" />
              <a
                href={contact.phoneHref}
                className="font-medium hover:text-primary"
              >
                {contact.phone}
              </a>
            </li>
            <li className="mr-4 hidden items-center border-r border-white/20 pr-5 2xl:flex">
              <MapPin aria-hidden className="mr-2.5 size-[14px]" />
              <span>{contact.address}</span>
            </li>
            <li className="flex items-center">
              <Mail aria-hidden className="mr-2.5 size-[14px] max-lg:size-[15px]" />
              <a
                href={contact.emailHref}
                className="font-medium hover:text-primary"
              >
                {contact.email}
              </a>
            </li>
          </ul>
          <SocialLinks variant="plain" />
        </div>
      </Container>
    </div>
  );
}

import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/shared/social-links";

export function HeaderTopBar({ notice }: { notice: string }) {
  const { contact } = siteConfig;
  return (
    <div className="bg-title py-2 text-white">
      <div className="mx-auto flex w-full max-w-[1944px] items-center justify-center md:justify-between">
        <div className="pl-[15px] xl:pl-[30px] min-[1300px]:pl-[50px]">
          <p className="mb-0 text-sm text-white md:text-base">{notice}</p>
        </div>

        <div className="hidden items-center justify-between gap-[50px] pr-[15px] md:flex lg:w-[680px] xl:w-[687px] xl:pr-[30px] min-[1300px]:pr-[50px] 2xl:w-[1080px]">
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
      </div>
    </div>
  );
}

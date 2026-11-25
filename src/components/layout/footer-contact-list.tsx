import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FooterContactList() {
  const { contact } = siteConfig;
  const items = [
    { Icon: Phone, href: contact.phoneHref, text: contact.phone },
    { Icon: Mail, href: contact.emailHref, text: contact.email },
    { Icon: MapPin, text: contact.address },
  ];

  return (
    <>
      {items.map(({ Icon, href, text }) => (
        <p key={text} className="mb-2.5 flex font-normal text-white last:mb-0">
          <Icon
            aria-hidden
            className="mt-[5px] mr-2.5 size-4 shrink-0 text-primary"
          />
          {href ? (
            <a href={href} className="text-white hover:text-primary">
              {text}
            </a>
          ) : (
            text
          )}
        </p>
      ))}
    </>
  );
}

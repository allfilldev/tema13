import Link from "next/link";
import type { FooterLink } from "@/components/layout/site-footer";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/config/site";

export function FooterBottomBar({ legalLinks }: { legalLinks: FooterLink[] }) {
  return (
    <div className="bg-black py-[25px]">
      <Container>
        <div className="-mx-3 flex flex-wrap items-center justify-between gap-y-2 max-md:justify-center">
          <p className="mb-0 px-3 text-center text-light">
            &copy; 2026{" "}
            <Link href="/" className="text-light hover:text-white">
              {siteConfig.name}.
            </Link>{" "}
            Hak cipta dilindungi.
          </p>
          <ul className="m-0 flex list-none flex-wrap items-center justify-center p-0 px-3">
            {legalLinks.map((link) => (
              <li
                key={link.label}
                className="after:mx-5 after:text-light after:content-['/'] last:after:hidden"
              >
                <Link href={link.href} className="text-light hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}

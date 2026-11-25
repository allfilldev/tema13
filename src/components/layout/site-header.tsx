import { mainNav } from "@/config/site";
import { HeaderTopBar } from "@/components/layout/header-top-bar";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLink } from "@/components/layout/nav-link";
import { SearchDialog } from "@/components/layout/search-dialog";
import { SideMenu } from "@/components/layout/side-menu";
import { SideMenuContent } from "@/components/layout/side-menu-content";
import { StickyHeader } from "@/components/layout/sticky-header";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";

export function SiteHeader({
  notice = "Selamat datang di Bangun Cipta",
}: {
  notice?: string;
}) {
  return (
    <header className="absolute top-0 left-0 z-[41] w-full overflow-x-clip">
      <HeaderTopBar notice={notice} />

      <StickyHeader>
        <Container className="flex items-stretch justify-between">
          <div className="relative flex items-center border-r-[5px] border-white bg-primary py-[14px] before:absolute before:inset-y-0 before:right-full before:w-screen before:translate-x-px before:bg-primary before:content-[''] pr-[60px] pl-0 max-md:pr-[15px]">
            <SiteLogo variant="white" />
          </div>

          <div className="relative isolate flex flex-1 items-center justify-between border-l-[5px] border-white pl-[15px] before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-screen before:bg-white/10 before:content-[''] xl:pl-[30px]">
            <nav aria-label="Menu utama" className="hidden lg:block">
              <ul className="m-0 flex list-none p-0">
                {mainNav.map((item) => (
                  <li key={item.href} className="relative [&:not(:first-child)]:ml-6 xl:[&:not(:first-child)]:ml-10">
                    <NavLink
                      href={item.href}
                      className="relative block py-[22px] font-heading text-base font-semibold text-white capitalize hover:text-primary-light 2xl:font-bold"
                      activeClassName="text-primary-light"
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <MobileMenu items={mainNav} triggerClassName="my-[6px] ml-auto lg:hidden" />

            <div className="ml-2.5 hidden items-center gap-[30px] 2xl:flex">
              <SearchDialog triggerClassName="inline-flex size-[45px] items-center justify-center rounded-full border border-border bg-transparent text-base text-white hover:border-primary hover:bg-primary hover:text-white" />
              <SideMenu>
                <SideMenuContent />
              </SideMenu>
            </div>
          </div>
        </Container>
      </StickyHeader>
    </header>
  );
}

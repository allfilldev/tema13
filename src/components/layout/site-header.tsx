import { mainNav } from "@/config/site";
import { HeaderTopBar } from "@/components/layout/header-top-bar";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLink } from "@/components/layout/nav-link";
import { SearchDialog } from "@/components/layout/search-dialog";
import { SideMenu } from "@/components/layout/side-menu";
import { SideMenuContent } from "@/components/layout/side-menu-content";
import { StickyHeader } from "@/components/layout/sticky-header";
import { SiteLogo } from "@/components/shared/site-logo";

export function SiteHeader({
  notice = "Selamat datang di Bangun Cipta",
}: {
  notice?: string;
}) {
  return (
    <header className="absolute top-0 left-0 z-[41] w-full">
      <HeaderTopBar notice={notice} />

      <StickyHeader>
        <div className="mx-auto flex w-full max-w-[1944px] items-stretch justify-between">
          <div className="flex items-center border-r-[5px] border-white bg-primary py-[14px] pr-[100px] pl-[15px] max-md:pr-[15px] xl:pl-[30px] min-[1300px]:pl-[50px]">
            <SiteLogo variant="white" />
          </div>

          <div className="relative flex items-center justify-between border-l-[5px] border-white bg-white/10 px-[15px] xl:px-[30px] min-[1300px]:px-[50px] 2xl:w-[1080px]">
            <nav aria-label="Menu utama" className="hidden lg:block">
              <ul className="m-0 flex list-none p-0">
                {mainNav.map((item) => (
                  <li key={item.href} className="relative [&:not(:first-child)]:ml-10">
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

            <MobileMenu items={mainNav} triggerClassName="my-[6px] lg:hidden" />

            <div className="ml-2.5 hidden items-center gap-[30px] 2xl:flex">
              <SearchDialog triggerClassName="inline-flex size-[45px] items-center justify-center rounded-full border border-border bg-transparent text-base text-white hover:border-primary hover:bg-primary hover:text-white" />
              <SideMenu>
                <SideMenuContent />
              </SideMenu>
            </div>
          </div>
        </div>
      </StickyHeader>
    </header>
  );
}

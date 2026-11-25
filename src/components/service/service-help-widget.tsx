import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { WidgetTitle } from "@/components/shared/widget-title";
import { Button } from "@/components/ui/button";

type ServiceHelpWidgetProps = {
  title: React.ReactNode;
  label: string;
  telepon: string;
  teleponHref: string;
  tombol: { label: string; href: string };
};

export function ServiceHelpWidget({
  title,
  label,
  telepon,
  teleponHref,
  tombol,
}: ServiceHelpWidgetProps) {
  return (
    <div className="relative isolate mb-10 overflow-hidden bg-title bg-[url('/img/widget/widget_banner.png')] bg-cover bg-center px-20 py-[50px] text-center before:absolute before:inset-0 before:-z-1 before:bg-title/90 before:content-[''] max-xl:px-[30px] max-xl:pt-[30px] max-xl:pb-10">
      <WidgetTitle className="mt-[-0.12em] mb-[30px] max-w-none border-b border-white/10 pb-[30px] leading-[34px] max-xl:text-[22px]">
        {title}
      </WidgetTitle>
      <div>
        <p className="mb-[5px] text-light">{label}</p>
        <h4 className="mb-[5px] font-medium">
          <a href={teleponHref} className="block text-white hover:text-primary">
            {telepon}
          </a>
        </h4>
        <Button asChild variant="theme-white" size="th" className="mt-[30px]">
          <Link href={tombol.href}>
            {tombol.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

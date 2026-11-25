import { BlogSidebar } from "@/components/blog/blog-sidebar";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

type BlogLayoutProps = {
  className?: string;
  children: React.ReactNode;
};

export function BlogLayout({ className, children }: BlogLayoutProps) {
  return (
    <section className={cn("space-section-top space-extra-section-bottom", className)}>
      <Container>
        <div className="-mx-3 flex flex-wrap">
          <div className="w-full px-3 lg:w-7/12 2xl:w-8/12">{children}</div>
          <div className="w-full px-3 lg:w-5/12 2xl:w-4/12">
            <BlogSidebar />
          </div>
        </div>
      </Container>
    </section>
  );
}

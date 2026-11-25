import { PostCard } from "@/components/cards/post-card";
import { Container } from "@/components/shared/container";
import { SectionTitle } from "@/components/shared/section-title";
import { Slider } from "@/components/shared/slider";
import { SliderArrow } from "@/components/shared/slider-arrow";
import type { BeritaBagianData } from "@/content/beranda";
import type { Berita } from "@/content/berita";

type BlogSectionProps = {
  data: BeritaBagianData;
  items: Berita[];
};

const arrowClass =
  "invisible absolute top-1/2 -mt-[30px] opacity-0 group-hover/blog:visible group-hover/blog:opacity-100 max-[1600px]:hidden";

export function BlogSection({ data, items }: BlogSectionProps) {
  return (
    <section id="blog-sec" className="group/blog space-section">
      <Container>
        <SectionTitle subtitle={data.subjudul} title={data.judul} align="center" />
        <Slider
          label="Berita terbaru"
          className="[&_[data-slot=carousel-content]]:-my-[30px] [&_[data-slot=carousel-content]]:py-[30px]"
          contentClassName="-ml-6"
          itemClassName="basis-full pl-6 lg:basis-1/2 xl:basis-1/3"
          controls={
            <>
              <SliderArrow direction="prev" className={`${arrowClass} -left-[100px]`} />
              <SliderArrow direction="next" className={`${arrowClass} -right-[100px]`} />
            </>
          }
        >
          {items.map((berita) => (
            <PostCard
              key={berita.slug}
              judul={berita.judul}
              href={`/berita/${berita.slug}`}
              penulis={berita.penulis}
              tanggal={berita.tanggal}
              gambar={berita.gambar}
              teksTombol={data.teksTombol}
              sizes="(min-width: 1200px) 33vw, (min-width: 992px) 50vw, 100vw"
            />
          ))}
        </Slider>
      </Container>
    </section>
  );
}

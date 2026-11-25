import Image from "next/image";
import { ArticleBody } from "@/components/blog/article-body";
import { PostMeta } from "@/components/blog/post-meta";
import { TagCloud } from "@/components/blog/tag-cloud";
import { PrevNextNav } from "@/components/shared/prev-next-nav";
import { FacebookIcon, LinkedinIcon, TwitterIcon } from "@/components/shared/social-icons";
import { SocialLinks } from "@/components/shared/social-links";
import type { Berita } from "@/content/berita";
import { absoluteUrl } from "@/lib/seo";

type ArticleDetailProps = {
  berita: Berita;
  sebelumnya: Berita;
  berikutnya: Berita;
};

export function ArticleDetail({ berita, sebelumnya, berikutnya }: ArticleDetailProps) {
  const { gambarBesar } = berita;
  const url = encodeURIComponent(absoluteUrl(`/berita/${berita.slug}`));
  const judul = encodeURIComponent(berita.judul);

  return (
    <article className="mb-[30px] overflow-hidden border border-title/10 min-[1300px]:mr-4">
      <Image
        src={gambarBesar.src}
        alt={gambarBesar.alt}
        width={gambarBesar.lebar}
        height={gambarBesar.tinggi}
        priority
        sizes="(min-width: 1400px) 850px, (min-width: 992px) 58vw, 100vw"
        className="h-auto w-full bg-smoke"
      />
      <div className="p-10 max-2xl:px-[30px] max-md:px-5 max-md:py-[30px]">
        <PostMeta
          penulis={berita.penulis}
          tanggal={berita.tanggal}
          className="-mt-[0.35em] mb-2.5"
        />
        <h2 className="mb-[15px] text-[30px] leading-[1.4] font-bold max-2xl:text-[28px] max-md:text-2xl max-md:leading-[1.3]">
          {berita.judul}
        </h2>
        <ArticleBody blok={berita.isi} />
      </div>

      <div className="mx-10 max-2xl:mx-[30px] max-md:mx-5">
        <div className="flex flex-wrap items-end justify-between gap-y-5">
          <div>
            <h3 className="mb-[15px] block text-xl font-bold max-md:mb-2.5 max-md:text-lg">
              Tag Terkait:
            </h3>
            <TagCloud
              items={berita.tag.map((tag) => ({
                label: tag,
                href: `/berita?cari=${encodeURIComponent(tag)}`,
              }))}
            />
          </div>
          <div>
            <h3 className="sr-only">Bagikan artikel</h3>
            <SocialLinks
              variant="light"
              items={[
                {
                  label: "Bagikan ke Facebook",
                  href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
                  icon: FacebookIcon,
                },
                {
                  label: "Bagikan ke X (Twitter)",
                  href: `https://twitter.com/intent/tweet?url=${url}&text=${judul}`,
                  icon: TwitterIcon,
                },
                {
                  label: "Bagikan ke LinkedIn",
                  href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
                  icon: LinkedinIcon,
                },
              ]}
            />
          </div>
        </div>
        <PrevNextNav
          compact
          sebelumnya={{
            href: `/berita/${sebelumnya.slug}`,
            label: sebelumnya.judul,
            gambar: sebelumnya.gambarKecil,
          }}
          berikutnya={{
            href: `/berita/${berikutnya.slug}`,
            label: berikutnya.judul,
            gambar: berikutnya.gambarKecil,
          }}
          indeksHref="/berita"
          indeksLabel="Semua berita"
        />
      </div>
    </article>
  );
}

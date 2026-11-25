import Image from "next/image";
import { ArticleQuote } from "@/components/blog/article-quote";
import type { BlokArtikel } from "@/content/berita";

type ArticleBodyProps = {
  blok: readonly BlokArtikel[];
};

export function ArticleBody({ blok }: ArticleBodyProps) {
  return (
    <div className="copy-compact [&>:last-child]:mb-0">
      {blok.map((item, index) => {
        switch (item.jenis) {
          case "paragraf":
            return <p key={index}>{item.teks}</p>;
          case "subjudul":
            return (
              <h3 key={index} className="mt-5 mb-2.5 text-2xl max-md:text-[22px]">
                {item.teks}
              </h3>
            );
          case "kutipan":
            return <ArticleQuote key={index} teks={item.teks} sumber={item.sumber} />;
          case "galeri":
            return (
              <ul
                key={index}
                className="my-[30px] grid list-none gap-x-6 gap-y-[30px] p-0 sm:grid-cols-2"
              >
                {item.gambar.map((gambar) => (
                  <li key={gambar.src}>
                    <Image
                      src={gambar.src}
                      alt={gambar.alt}
                      width={gambar.lebar}
                      height={gambar.tinggi}
                      sizes="(min-width: 576px) 25vw, 100vw"
                      className="h-auto w-full"
                    />
                  </li>
                ))}
              </ul>
            );
        }
      })}
    </div>
  );
}

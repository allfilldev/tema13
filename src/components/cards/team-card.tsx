import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/shared/social-icons";
import type { AnggotaTim } from "@/content/tim";

type TeamCardProps = {
  anggota: Pick<AnggotaTim, "slug" | "nama" | "jabatan" | "foto" | "sosial">;
  sizes?: string;
  className?: string;
};

const socialLinkClass =
  "flex h-[46px] items-center justify-center border-b border-title/10 text-foreground last:border-b-0 hover:text-primary";

export function TeamCard({
  anggota,
  sizes = "(min-width: 1200px) 285px, (min-width: 576px) 50vw, 100vw",
  className,
}: TeamCardProps) {
  const { slug, nama, jabatan, foto, sosial } = anggota;

  return (
    <article className={className}>
      <div className="relative mb-6">
        <Image
          src={foto.src}
          alt={foto.alt}
          width={foto.lebar}
          height={foto.tinggi}
          sizes={sizes}
          className="h-auto w-full"
        />
        <div className="group/activate">
          <button
            type="button"
            aria-label={`Tampilkan media sosial ${nama}`}
            className="absolute right-[30px] z-1 flex size-[50px] -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white"
          >
            <Plus
              aria-hidden="true"
              className="size-5 transition-transform duration-400 group-hover/activate:rotate-45 group-focus-within/activate:rotate-45"
            />
          </button>
          <div className="invisible absolute right-[30px] -bottom-[50px] z-0 w-[50px] origin-center scale-y-50 rounded-t-[25px] bg-white pt-px pb-[22px] opacity-0 transition-all duration-400 group-focus-within/activate:visible group-focus-within/activate:bottom-0 group-focus-within/activate:scale-y-100 group-focus-within/activate:opacity-100 group-hover/activate:visible group-hover/activate:bottom-0 group-hover/activate:scale-y-100 group-hover/activate:opacity-100">
            <a
              href={sosial.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Facebook ${nama}`}
              className={socialLinkClass}
            >
              <FacebookIcon className="size-4" />
            </a>
            <a
              href={sosial.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Twitter ${nama}`}
              className={socialLinkClass}
            >
              <TwitterIcon className="size-4" />
            </a>
            <a
              href={sosial.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn ${nama}`}
              className={socialLinkClass}
            >
              <LinkedinIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
      <div>
        <h3 className="mb-1 text-[22px]">
          <Link href={`/tim/${slug}`} className="text-title hover:text-primary">
            {nama}
          </Link>
        </h3>
        <span className="-mb-[0.5em] block font-heading text-sm font-medium">{jabatan}</span>
      </div>
    </article>
  );
}

import { Quote } from "lucide-react";

type ArticleQuoteProps = {
  teks: string;
  sumber: string;
};

export function ArticleQuote({ teks, sumber }: ArticleQuoteProps) {
  return (
    <blockquote className="relative my-[35px] block overflow-hidden bg-smoke p-10 text-lg font-medium text-title italic max-xl:px-5">
      <Quote
        aria-hidden="true"
        className="absolute right-10 bottom-[30px] size-20 fill-current stroke-none opacity-10 max-xl:right-5 max-xl:size-16"
      />
      <p className="relative z-3 -mt-[0.3em] mb-[30px] w-full font-sans text-[22px] leading-[34px] font-normal text-title not-italic max-sm:text-lg">
        {teks}
      </p>
      <cite className="relative mb-[-0.1em] ml-2.5 inline-block pl-[50px] font-heading text-lg leading-none font-bold text-title not-italic before:absolute before:bottom-2 before:-left-2.5 before:h-[3px] before:w-[50px] before:bg-title before:content-['']">
        {sumber}
      </cite>
    </blockquote>
  );
}

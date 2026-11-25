"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="relative max-sm:text-center"
    >
      <div className="relative flex items-center gap-2.5 max-sm:block">
        <Input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Alamat email"
          aria-label="Alamat email"
          disabled={submitted}
          variant="light"
          size="lg"
          className="pr-[200px] max-sm:h-[60px] max-sm:px-5"
        />
        <Button
          type="submit"
          variant="theme-white"
          size="th"
          disabled={submitted}
          className="absolute right-[5px] h-[60px] px-10 py-0 max-md:py-0 max-sm:relative max-sm:right-0 max-sm:mt-5 max-sm:w-full"
        >
          Berlangganan
        </Button>
      </div>
      <p role="status" className="mt-3 mb-0 text-sm text-white/80">
        {submitted ? "Terima kasih! Email Anda sudah kami catat." : ""}
      </p>
    </form>
  );
}

"use client";

import { ArrowRight, MessageSquare } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { TextareaField, TextField } from "@/components/forms/text-field";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { bacaForm, galatPertama } from "@/lib/validasi";

type TeamMessageFormProps = {
  penerima: string;
  className?: string;
};

const group = "mb-6";

const skema = z.object({
  nama: z.string().min(1, "Nama wajib diisi."),
  email: z
    .string()
    .min(1, "Email wajib diisi.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format email belum benar."),
  pesan: z.string().min(1, "Pesan wajib diisi."),
});

type Kolom = keyof typeof skema.shape;
type Errors = Partial<Record<Kolom, string>>;

const kolom = Object.keys(skema.shape) as Kolom[];

function validate(data: FormData): Errors {
  const hasil = skema.safeParse(bacaForm(data, kolom));
  return hasil.success ? {} : galatPertama(hasil.error);
}

export function TeamMessageForm({ penerima, className }: TeamMessageFormProps) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSent(false);
      return;
    }
    form.reset();
    setSent(true);
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={cn("bg-smoke p-[70px] max-lg:p-10 max-sm:px-5", className)}
    >
      <h3 className="mb-[30px]">Tulis Pesan</h3>
      <div className="grid grid-cols-1 gap-x-6 md:grid-cols-2">
        <TextField id="pesan-nama" name="nama" label="Nama Anda" autoComplete="name" error={errors.nama} wrapperClassName={group} />
        <TextField id="pesan-email" name="email" label="Alamat email" type="email" autoComplete="email" error={errors.email} wrapperClassName={group} />
        <TextField id="pesan-telepon" name="telepon" label="Nomor telepon" type="tel" autoComplete="tel" wrapperClassName={group} />
        <TextField id="pesan-subjek" name="subjek" label="Subjek" wrapperClassName={group} />
        <TextareaField
          id="pesan-isi"
          name="pesan"
          label="Pesan"
          rows={4}
          error={errors.pesan}
          wrapperClassName={cn(group, "md:col-span-2")}
          className="pr-[60px]"
        >
          <MessageSquare
            aria-hidden="true"
            className="pointer-events-none absolute top-[19px] right-[30px] size-4 text-foreground"
          />
        </TextareaField>
        <div className="md:col-span-2">
          <Button type="submit" variant="theme" size="th">
            Kirim Pesan
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      <p role="status" className="mt-3 mb-0 text-success">
        {sent ? `Terima kasih! Pesan untuk ${penerima} sudah kami catat dan akan segera dibalas.` : ""}
      </p>
    </form>
  );
}

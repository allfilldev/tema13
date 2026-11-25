"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import { kirimPesanKontak } from "@/app/kontak/actions";
import { SelectField } from "@/components/forms/select-field";
import { TextareaField, TextField } from "@/components/forms/text-field";
import { Button } from "@/components/ui/button";
import { jenisLayanan, kontakHalaman } from "@/content/kontak";
import { keadaanAwalKontak } from "@/lib/kontak";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(kirimPesanKontak, keadaanAwalKontak);
  const { errors, values } = state;

  return (
    <form
      action={formAction}
      noValidate
      aria-labelledby="judul-form-kontak"
      className="h-full bg-smoke p-[70px] max-md:p-10 max-sm:px-5"
    >
      <h2 id="judul-form-kontak" className="mb-[15px] text-[30px] max-md:text-[26px]">
        {kontakHalaman.formJudul}
      </h2>
      <p className="mb-[30px]">{kontakHalaman.formDeskripsi}</p>

      <div key={state.token} className="grid gap-6 md:grid-cols-2">
        <TextField
          name="nama"
          label="Nama lengkap"
          type="text"
          required
          autoComplete="name"
          maxLength={100}
          defaultValue={values.nama}
          error={errors.nama}
        />
        <TextField
          name="email"
          label="Alamat email"
          type="email"
          required
          autoComplete="email"
          maxLength={254}
          defaultValue={values.email}
          error={errors.email}
        />
        <TextField
          name="telepon"
          label="Nomor telepon"
          type="tel"
          required
          autoComplete="tel"
          maxLength={20}
          defaultValue={values.telepon}
          error={errors.telepon}
        />
        <SelectField
          name="jenis"
          label="Jenis layanan"
          options={jenisLayanan}
          defaultValue={values.jenis || undefined}
          required
          error={errors.jenis}
        />
        <TextareaField
          name="pesan"
          label="Pesan Anda"
          rows={3}
          required
          maxLength={2000}
          defaultValue={values.pesan}
          error={errors.pesan}
          wrapperClassName="md:col-span-2"
        />

        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Situs web
            <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        <div className="md:col-span-2">
          <Button type="submit" variant="theme" size="th" loading={pending}>
            Kirim Pesan
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>

      <p
        role="status"
        className={cn(
          "mt-3 mb-0",
          state.status === "success" && "text-success",
          state.status === "error" && "text-error",
        )}
      >
        {state.message}
      </p>
    </form>
  );
}

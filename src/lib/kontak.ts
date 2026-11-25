import { z } from "zod";
import { jenisLayanan } from "@/content/kontak";
import { bacaForm, galatPertama } from "@/lib/validasi";

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const POLA_TELEPON = /^\+?[0-9\s().-]+$/;

const PESAN_EMAIL = "Masukkan alamat email yang valid.";
const PESAN_TELEPON = "Masukkan nomor telepon yang valid (8 sampai 15 angka).";

const panjang = (min: number, max: number, pesan: string) =>
  z.string().min(min, pesan).max(max, pesan);

const skemaKontak = z.object({
  nama: panjang(2, 100, "Nama lengkap harus 2 sampai 100 karakter."),
  email: z.string().max(254, PESAN_EMAIL).regex(POLA_EMAIL, PESAN_EMAIL),
  telepon: z
    .string()
    .max(20, PESAN_TELEPON)
    .regex(POLA_TELEPON, PESAN_TELEPON)
    .refine((nilai) => {
      const digit = nilai.replace(/\D/g, "").length;
      return digit >= 8 && digit <= 15;
    }, PESAN_TELEPON),
  jenis: z
    .string()
    .refine((nilai) => jenisLayanan.some((opsi) => opsi.value === nilai), "Pilih jenis layanan."),
  pesan: panjang(10, 2000, "Pesan harus 10 sampai 2000 karakter."),
});

export type KolomKontak = keyof typeof skemaKontak.shape;

const kolomKontak = Object.keys(skemaKontak.shape) as KolomKontak[];

export type KeadaanKontak = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Partial<Record<KolomKontak, string>>;
  values: Record<KolomKontak, string>;
  token: number;
};

export const keadaanAwalKontak: KeadaanKontak = {
  status: "idle",
  message: "",
  errors: {},
  values: { nama: "", email: "", telepon: "", jenis: "", pesan: "" },
  token: 0,
};

export function validasiKontak(formData: FormData) {
  const values = bacaForm(formData, kolomKontak);
  const hasil = skemaKontak.safeParse(values);
  const errors: KeadaanKontak["errors"] = hasil.success ? {} : galatPertama(hasil.error);
  return { values, errors };
}

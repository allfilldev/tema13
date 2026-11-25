"use server";

import { type KeadaanKontak, keadaanAwalKontak, validasiKontak } from "@/lib/kontak";

const PESAN_BERHASIL =
  "Terima kasih! Pesan Anda sudah kami terima dan tim kami akan segera menghubungi Anda.";

export async function kirimPesanKontak(
  keadaanSebelumnya: KeadaanKontak,
  formData: FormData,
): Promise<KeadaanKontak> {
  const token = keadaanSebelumnya.token + 1;
  const sukses: KeadaanKontak = {
    ...keadaanAwalKontak,
    status: "success",
    message: PESAN_BERHASIL,
    token,
  };

  if (formData.get("website")) return sukses;

  const { values, errors } = validasiKontak(formData);

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Periksa kembali isian yang ditandai, lalu kirim ulang.",
      errors,
      values,
      token,
    };
  }

  return sukses;
}

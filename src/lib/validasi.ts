import type { z } from "zod";

export function bacaForm<K extends string>(
  formData: FormData,
  kolom: readonly K[],
): Record<K, string> {
  return Object.fromEntries(
    kolom.map((nama) => {
      const nilai = formData.get(nama);
      return [nama, typeof nilai === "string" ? nilai.trim() : ""];
    }),
  ) as Record<K, string>;
}

export function galatPertama<K extends string>(error: z.ZodError): Partial<Record<K, string>> {
  const galat: Partial<Record<K, string>> = {};
  for (const { path, message } of error.issues) galat[path[0] as K] ??= message;
  return galat;
}

# zod

Validasi isian form. Versi 4 (`zod@^4`), dependensi langsung.

## Pemakaian di repo

- **Form kontak**: `src/lib/kontak.ts` memuat `skemaKontak` dan `validasiKontak(formData)`. Server action `src/app/kontak/actions.ts` memanggilnya; hasilnya `{ values, errors }`.
- **Form pesan tim**: `src/components/team/team-message-form.tsx` punya schema sendiri dan memvalidasi di klien (zod ikut ke bundle halaman tim).
- **Helper bersama**: `src/lib/validasi.ts`
  - `bacaForm(formData, kolom)` mengubah `FormData` jadi `Record<kolom, string>` (nilai non-string jadi `""`, dipangkas `trim()`).
  - `galatPertama(error)` mengambil pesan galat pertama tiap kolom dari `ZodError`.

## Pola menambah form baru

```ts
const skema = z.object({ nama: z.string().min(1, "Nama wajib diisi.") });
const kolom = Object.keys(skema.shape) as (keyof typeof skema.shape)[];

const values = bacaForm(formData, kolom);
const hasil = skema.safeParse(values);
const errors = hasil.success ? {} : galatPertama(hasil.error);
```

## Keputusan

- Pesan galat ditulis di schema (argumen kedua `min`/`max`/`regex`/`refine`), bukan memakai pesan bawaan zod.
- Email memakai `regex`, bukan `z.email()`, supaya aturan lama dipertahankan. Form kontak dan form tim sengaja memakai regex berbeda seperti sebelumnya.
- Isian di-`trim` oleh `bacaForm` sebelum divalidasi, jadi schema memakai `z.string()` biasa.
- Bila ukuran bundle klien jadi masalah, `zod/mini` adalah varian yang lebih kecil.

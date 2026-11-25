# shadcn/ui

Terpasang pada 2026-10-29 lewat `bunx shadcn@latest init -t next -b radix -d -y`.

## Konfigurasi

Sumber kebenaran ada di `components.json`.

| Item | Nilai |
| --- | --- |
| Style | `radix-nova` |
| Base library | Radix (paket `radix-ui`) |
| Base color | `neutral` |
| CSS variables | ya, di `src/app/globals.css` |
| Icon | `lucide-react` |
| RSC | ya |
| Tailwind config | kosong (Tailwind v4, token lewat CSS) |

Alias:

| Alias | Lokasi |
| --- | --- |
| `@/components` | `src/components/` |
| `@/components/ui` | `src/components/ui/` (komponen shadcn) |
| `@/lib/utils` | `src/lib/utils.ts` (`cn`) |
| `@/hooks` | `src/hooks/` |

## Menambah komponen

```bash
bunx shadcn@latest add card
bunx shadcn@latest add dialog input label
```

File masuk ke `src/components/ui/` dan **menjadi milik repo ini**: boleh diedit. Jangan menimpa komponen yang sudah dimodifikasi tanpa `git diff` dulu (`add` akan menanyakan sebelum menimpa; jangan pakai `--overwrite` sembarangan).

Jika sebuah komponen shadcn dimodifikasi dari aslinya, catat perubahannya di bagian "Keputusan dan hal yang perlu diketahui" di bawah.

## Mengubah tema

Seluruh warna dan radius ada di `src/app/globals.css`:

- `:root` untuk mode terang, `.dark` untuk mode gelap (format `oklch`).
- `--radius` mengatur skala radius seluruh komponen.
- `--primary` adalah warna brand utama: biru `#0162ca` (varian `theme-blue` template Insurax). Token tambahan template: `--title`, `--smoke`, `--smoke-2`, `--navy`, `--light`, `--yellow`, `--success`, `--error`.

Komponen hanya memakai utility token (`bg-primary`, `text-muted-foreground`, `border-border`). Jangan menulis hex atau palet Tailwind mentah (`zinc-500`) di komponen.

## Keputusan dan hal yang perlu diketahui

- **Radix, bukan Base UI.** CLI menawarkan `radix`, `base`, `aria`. Dipilih Radix karena paling umum dan dokumentasinya paling banyak. Mengganti base di kemudian hari berarti meng-install ulang semua komponen.
- **`cn` dari paket `cn`**, bukan `clsx` + `tailwind-merge`. Ini bawaan CLI saat ini (`src/lib/utils.ts` hanya `export { cn } from "cn"`). Paket tersebut dari org `shadcn-ui` di GitHub. Impor tetap lewat `@/lib/utils`, jadi bisa diganti tanpa menyentuh komponen.
- **Dark mode berbasis class `.dark`.** Boilerplate Next sebelumnya memakai `prefers-color-scheme`; itu dihapus oleh CLI. Saat ini tidak ada toggle dan class `.dark` tidak dipasang di mana pun, jadi tampilan selalu terang. Untuk mengaktifkan, pasang provider tema (mis. `next-themes`) atau pasang class `dark` sendiri. Belum diputuskan.
- **Perbaikan font di `globals.css`.** CLI menulis `--font-sans: var(--font-sans)` (merujuk dirinya sendiri, font tidak akan termuat). Sudah diganti menjadi `var(--font-roboto)` (isi) dan `--font-heading: var(--font-red-hat-display)` (judul), sama dengan variabel `next/font` di `src/app/layout.tsx`. Jika menjalankan `shadcn init` ulang atau `--reinstall`, periksa baris ini lagi.
- **Dependency yang ikut terpasang**: `radix-ui`, `class-variance-authority`, `cn`, `lucide-react`, `tw-animate-css`, dan `shadcn` (dipakai untuk `@import "shadcn/tailwind.css"`).
- **Verifikasi**: `tsc --noEmit`, `eslint`, dan `next build` lolos setelah setup. Tampilan di browser belum dicek.

## Perubahan komponen untuk template Insurax

- **`button.tsx`**: ditambah varian `theme`, `theme-white`, `white`, `dark`, `outline-dark`, `outline-light` dan `size="th"` yang meniru tombol `.th-btn` template (efek sapuan lewat utility `btn-sweep` di `globals.css`).
- **`sheet.tsx`**: `SheetContent` menerima prop opsional `overlayClassName` agar overlay bisa memakai warna template (hitam 60%/75%).
- **`carousel.tsx`**: `canScrollPrev`/`canScrollNext` dibaca lewat `useSyncExternalStore` (berlangganan event `select`/`reInit` embla) sebagai ganti `useState` + `useEffect`, sehingga lolos aturan `react-hooks/set-state-in-effect` tanpa workaround dan tanpa mematikan aturan.
- **`button.tsx`**: prop `loading` mengganti isi tombol dengan `Spinner` (konten asli tetap dirender `invisible` agar lebar tombol tidak berubah) dan memasang `disabled`, `aria-busy`, `data-loading`. Tidak berlaku bila `asChild`. Efek hover memakai `not-disabled:hover:` dan `btn-sweep` memakai `:not(:disabled)`, sehingga tombol disabled atau loading tidak beranimasi saat di-hover.
- **`spinner.tsx`**: komponen `Spinner` dari shadcn (`Loader2Icon` dengan `animate-spin`).
- **`field-variants.ts`**: satu `fieldVariants` (cva) dipakai `Input`, `Textarea`, dan `SelectTrigger`. Varian `variant`: `default`, `theme` (putih di atas `bg-smoke`), `bordered`, `light` (di latar gelap), `pill`. Ukuran `size`: `default`, `th` (60px), `lg` (70px). Tambah tampilan baru cukup dengan varian baru di file ini, jangan menumpuk className di pemakai. Form memakai `TextField`, `TextareaField`, dan `SelectField` di `src/components/forms/`.
- **Cursor**: diatur sekali di `globals.css` (`@layer base`): `pointer` untuk `button`, `a[href]`, `select`, `summary`, `label[for]`; `not-allowed` untuk elemen disabled; `wait` untuk `[aria-busy="true"]`. Jangan menulis `cursor-pointer` di komponen. Tailwind v4 membuat tombol berkursor `default`, itu sebabnya aturan ini perlu.
- Komponen terpasang tambahan: accordion, carousel, dialog, input, label, progress, select, sheet, tabs, textarea. `carousel` menambah dependency `embla-carousel-react`; slider di situs dibungkus `src/components/shared/slider.tsx`.

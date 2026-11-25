const formatPanjang = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatTanggalPanjang(tanggalIso: string): string {
  return formatPanjang.format(new Date(`${tanggalIso}T00:00:00Z`));
}

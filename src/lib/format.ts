export function slugToName(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatRupiah(value: number | null | undefined) {
  if (!value) return "Tarif dikonfirmasi admin";
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export function confirmOr(value: string | null | undefined, fallback = "Dikonfirmasi admin") {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (!trimmed || /dikonfirmasi admin/i.test(trimmed)) return fallback;
  return trimmed;
}

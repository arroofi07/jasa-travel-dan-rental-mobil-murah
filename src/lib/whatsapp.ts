import { company } from "@/data/company";

export function waLink(phoneWa: string, text: string) {
  return `https://wa.me/${phoneWa}?text=${encodeURIComponent(text)}`;
}

export function defaultWaText(topic?: string) {
  if (topic) {
    return `Halo ${company.name}, saya ingin pesan ${topic}.`;
  }
  return `Halo ${company.name}, saya ingin bertanya jadwal dan harga.`;
}

export function bookingWaText(input: {
  service: string;
  route?: string;
  date?: string;
  passengers?: string;
  pickup?: string;
  destination?: string;
  note?: string;
}) {
  const lines = [
    `Halo ${company.name}, saya ingin memesan.`,
    `Layanan: ${input.service}`,
    input.route ? `Rute/pilihan: ${input.route}` : "",
    input.date ? `Tanggal: ${input.date}` : "",
    input.passengers ? `Penumpang: ${input.passengers}` : "",
    input.pickup ? `Titik jemput: ${input.pickup}` : "",
    input.destination ? `Tujuan: ${input.destination}` : "",
    input.note ? `Catatan: ${input.note}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

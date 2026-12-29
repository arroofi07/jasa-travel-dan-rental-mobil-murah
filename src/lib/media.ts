export const flyerMedia = {
  src: "/itw/travel-rental-idola-tebo-wisata.webp",
  alt: "CV Idola Tebo Wisata, travel dan rental mobil",
  width: 1024,
  height: 682,
} as const;

export const homeHeroMedia = {
  src: "/itw/hero-travel-sumatera.webp",
  alt: "Hiace dan Innova CV Idola Tebo Wisata di jalan Sumatera",
  width: 1280,
  height: 720,
} as const;

export function placeMedia(name: string) {
  return {
    src: flyerMedia.src,
    alt: `${name}, ${flyerMedia.alt}`,
  };
}

export function routeMedia(origin: string, destination: string) {
  return {
    src: flyerMedia.src,
    alt: `Travel ${origin} ke ${destination}, CV Idola Tebo Wisata`,
  };
}

export function serviceMedia(service: string) {
  const labels: Record<string, string> = {
    "jasa-ambulance": "Jasa ambulance",
    "rental-mobil": "Rental mobil",
    "rental-hiace": "Rental Hiace",
    "rental-bus-pariwisata": "Rental bus pariwisata",
    "rental-ambulance": "Rental ambulance",
    "paket-wisata": "Paket wisata",
  };
  return {
    src: flyerMedia.src,
    alt: `${labels[service] ?? "Layanan"} CV Idola Tebo Wisata`,
  };
}

export function hubMedia(kind: string) {
  const labels: Record<string, string> = {
    "rute-travel": "Rute travel Sumatera",
    promo: "Promo travel dan rental",
    kontak: "Kontak CV Idola Tebo Wisata",
    tentang: "Tentang CV Idola Tebo Wisata",
    galeri: "Galeri armada CV Idola Tebo Wisata",
  };
  return {
    src: flyerMedia.src,
    alt: labels[kind] ?? serviceMedia(kind).alt,
  };
}

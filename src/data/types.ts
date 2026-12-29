export type TravelRoute = {
  slug: string;
  path: string;
  origin: string;
  destination: string;
  title: string;
  description: string;
  h1: string;
  priceValue: number | null;
  priceText: string;
  distance: string | null;
  duration: string | null;
  schedule: string | null;
  charter: string | null;
  fleet: string | null;
  baggage: string | null;
  reverseSlug: string;
  excerpt: string;
};

export type ServicePage = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  priceValue: number | null;
  priceText: string | null;
  excerpt: string;
};

export type Region = {
  slug: string;
  name: string;
  services: string[];
};

export type ServiceKey =
  | "jasa-ambulance"
  | "rental-mobil"
  | "rental-hiace"
  | "rental-bus-pariwisata"
  | "rental-ambulance"
  | "paket-wisata";

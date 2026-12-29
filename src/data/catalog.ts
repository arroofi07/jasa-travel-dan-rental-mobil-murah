import regionsJson from "@/data/regions.json";
import routesJson from "@/data/routes.json";
import servicesJson from "@/data/services.json";
import { featuredReturnRouteSlugs, featuredRouteSlugs } from "@/data/company";
import type { Region, ServiceKey, ServicePage, TravelRoute } from "@/data/types";
import { slugToName } from "@/lib/format";
import { provinceOf } from "@/data/provinces";

export const routes = routesJson as TravelRoute[];
export const regions = regionsJson as Region[];
export const services = servicesJson as Record<ServiceKey, ServicePage[]>;

const routeMap = new Map(routes.map((route) => [route.slug, route]));
const regionMap = new Map(regions.map((region) => [region.slug, region]));

export function getRoute(slug: string) {
  return routeMap.get(slug);
}

export function getFeaturedRoutes() {
  return featuredRouteSlugs
    .map((slug) => routeMap.get(slug))
    .filter((route): route is TravelRoute => Boolean(route));
}

export function getFeaturedReturnRoutes() {
  return featuredReturnRouteSlugs
    .map((slug) => routeMap.get(slug))
    .filter((route): route is TravelRoute => Boolean(route));
}

export function getReverseRoute(route: TravelRoute) {
  return route.reverseSlug ? routeMap.get(route.reverseSlug) : undefined;
}

export function getRelatedRoutes(route: TravelRoute, limit = 8) {
  const reverse = route.reverseSlug ? routeMap.get(route.reverseSlug) : undefined;
  const rest = routes.filter(
    (item) =>
      item.slug !== route.slug &&
      item.slug !== reverse?.slug &&
      (item.origin === route.origin || item.destination === route.destination),
  );
  return [...(reverse ? [reverse] : []), ...rest].slice(0, limit);
}

export function getRoutesForPlace(place: string, limit = 8) {
  const needle = place.toLowerCase();
  return routes
    .filter(
      (route) =>
        route.origin.toLowerCase() === needle ||
        route.destination.toLowerCase() === needle,
    )
    .slice(0, limit);
}

export function getServicePages(service: ServiceKey) {
  return services[service] ?? [];
}

export function getServicePage(service: ServiceKey, slug: string) {
  return getServicePages(service).find((page) => page.slug === slug);
}

export function getRegion(slug: string) {
  return regionMap.get(slug);
}

export function regionLabel(slug: string) {
  return getRegion(slug)?.name ?? slugToName(slug);
}

export function regionProvince(slug: string) {
  return provinceOf(slug);
}

export function bookingRouteOptions() {
  return routes.map((route) => ({
    slug: route.slug,
    label: `${route.origin} ke ${route.destination}`,
    priceText: route.priceText,
  }));
}

export function groupedRouteOptions() {
  const groups = new Map<string, { path: string; label: string }[]>();
  for (const route of routes) {
    const list = groups.get(route.origin) ?? [];
    list.push({ path: route.path, label: route.h1 });
    groups.set(route.origin, list);
  }
  return [...groups.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], "id"))
    .map(([origin, items]) => ({ origin, routes: items }));
}

export function bookingRouteGroups() {
  const groups = new Map<string, { slug: string; label: string; priceText: string }[]>();
  for (const route of routes) {
    const list = groups.get(route.origin) ?? [];
    list.push({
      slug: route.slug,
      label: `${route.origin} ke ${route.destination}`,
      priceText: route.priceText,
    });
    groups.set(route.origin, list);
  }
  return [...groups.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], "id"))
    .map(([origin, items]) => ({ origin, routes: items }));
}

export const serviceMeta: Record<
  ServiceKey,
  { title: string; h1: string; description: string; serviceType: string }
> = {
  "jasa-ambulance": {
    title: "Jasa ambulance Sumatera",
    h1: "Jasa ambulance Sumatera",
    description:
      "Jasa ambulance dalam kota, antar kota, dan antarprovinsi. Setiap daerah di Sumatera punya halaman sendiri. Siap 24 jam. WhatsApp 0813-7466-1216.",
    serviceType: "Jasa ambulance",
  },
  "rental-mobil": {
    title: "Rental mobil seluruh Sumatera",
    h1: "Rental mobil seluruh Sumatera",
    description:
      "Rental mobil plus sopir untuk dalam kota, luar kota, dinas, dan wisata. Tersedia Avanza, Calya, Innova, dan halaman per daerah.",
    serviceType: "Rental mobil",
  },
  "rental-hiace": {
    title: "Rental Hiace seluruh Sumatera",
    h1: "Rental Hiace seluruh Sumatera",
    description:
      "Sewa Hiace untuk keluarga besar, wisata, atau rombongan. Tersedia di Padang, Sibolga, Palembang, dan kota lain di Sumatera.",
    serviceType: "Rental Hiace",
  },
  "rental-bus-pariwisata": {
    title: "Rental bus pariwisata Sumatera",
    h1: "Rental bus pariwisata Sumatera",
    description:
      "Sewa bus pariwisata untuk keluarga, study tour, dan instansi. Konsultasi unit dan jadwal via WhatsApp.",
    serviceType: "Rental bus pariwisata",
  },
  "rental-ambulance": {
    title: "Rental ambulance Sumatera",
    h1: "Rental ambulance Sumatera",
    description:
      "Rental ambulance untuk antar pasien, dalam kota, dan antar kota. Ketersediaan dan tarif dikonfirmasi admin.",
    serviceType: "Rental ambulance",
  },
  "paket-wisata": {
    title: "Paket wisata seluruh Sumatera",
    h1: "Paket wisata seluruh Sumatera",
    description:
      "Paket wisata Padang, Bukittinggi, dan destinasi Sumatera. Itinerary menyesuaikan peserta, hotel, dan tanggal.",
    serviceType: "Paket wisata",
  },
};

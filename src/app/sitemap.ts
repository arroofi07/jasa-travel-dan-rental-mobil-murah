import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { services, routes } from "@/data/catalog";
import { SITE_URL } from "@/data/company";
import { flyerMedia, homeHeroMedia } from "@/lib/media";

const staticPaths = [
  "/",
  "/tentang",
  "/kontak",
  "/galeri",
  "/promo",
  "/rute-travel",
  "/jasa-ambulance",
  "/rental-mobil",
  "/rental-hiace",
  "/rental-bus-pariwisata",
  "/rental-ambulance",
  "/paket-wisata",
];

const flyerImage = `${SITE_URL}${flyerMedia.src}`;
const heroImage = `${SITE_URL}${homeHeroMedia.src}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const lastModified = new Date("2026-12-29");
  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
    images: [path === "/" ? heroImage : flyerImage],
  }));

  for (const route of routes) {
    entries.push({
      url: `${SITE_URL}${route.path}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [flyerImage],
    });
  }

  for (const pages of Object.values(services)) {
    for (const page of pages) {
      entries.push({
        url: `${SITE_URL}${page.path}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.6,
        images: [flyerImage],
      });
    }
  }

  return entries;
}

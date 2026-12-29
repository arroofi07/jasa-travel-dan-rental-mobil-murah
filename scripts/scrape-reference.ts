/**
 * One-time scrape of pocvidolatebowisata.com into local JSON.
 * Run: bun scripts/scrape-reference.ts
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const BASE = "https://pocvidolatebowisata.com";
const ROOT = join(import.meta.dir, "..");
const OUT = join(ROOT, "src", "data");
const CONCURRENCY = 8;

type ScrapedPage = {
  url: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  canonical: string;
  priceText: string | null;
  priceValue: number | null;
  bodyText: string;
};

function decode(html: string) {
  return html
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html: string) {
  return decode(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " "));
}

function match(html: string, re: RegExp) {
  const m = html.match(re);
  return m ? decode(m[1]) : "";
}

function parsePrice(text: string): number | null {
  const m = text.replace(/\./g, "").match(/Rp\s*([0-9]{2,3}(?:[0-9]{3})+)/i) || text.replace(/\./g, "").match(/Rp\s*([0-9]+)/i);
  if (!m) return null;
  const n = Number(m[1]);
  return Number.isFinite(n) ? n : null;
}

function slugToName(slug: string) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

async function fetchText(url: string, tries = 3): Promise<string> {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "IdolaTeboRebuild/1.0 (local content migration)" },
      });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.text();
    } catch (error) {
      if (i === tries - 1) throw error;
      await Bun.sleep(400 * (i + 1));
    }
  }
  throw new Error(`failed ${url}`);
}

function parsePage(url: string, html: string): ScrapedPage {
  const path = new URL(url).pathname.replace(/\/$/, "") || "/";
  const title = match(html, /<title>(.*?)<\/title>/i);
  const description = match(html, /<meta name="description" content="([^"]*)"/i);
  const h1 = stripTags(match(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i));
  const canonical = match(html, /rel="canonical" href="([^"]*)"/i);
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  const bodyText = stripTags(main).slice(0, 4000);
  const priceText =
    match(html, /class="landing-price"[^>]*>([\s\S]*?)</i) ||
    match(html, /class="price"[^>]*>([\s\S]*?)</i) ||
    (bodyText.match(/Rp\s*[0-9.]+(?:\s*per penumpang)?/i)?.[0] ?? null);
  return {
    url,
    path,
    title,
    description,
    h1,
    canonical,
    priceText,
    priceValue: priceText ? parsePrice(priceText) : parsePrice(bodyText),
    bodyText,
  };
}

function extractFacts(text: string) {
  const distance = text.match(/Jarak\s+(±?\s*[0-9.]+\s*km|Dikonfirmasi admin)/i)?.[1] ?? null;
  const duration = text.match(/Lama tempuh\s+([0-9]+\s*jam|Dikonfirmasi admin)/i)?.[1] ?? null;
  const schedule =
    text.match(/Jam berangkat dari [^ ]+\s+(.+?)(?:Harga per penumpang|Carter|Armada)/i)?.[1]?.trim() ??
    text.match(/Pukul [^.]+\./i)?.[0] ??
    text.match(/Sekali sehari[^.]+\./i)?.[0] ??
    null;
  const charter = text.match(/Carter\s+(Rp\s*[0-9.]+|Dikonfirmasi admin)/i)?.[1] ?? null;
  const fleet = text.match(/Armada\s+(.+?)(?:Bagasi|$)/i)?.[1]?.trim() ?? null;
  const baggage = text.match(/Bagasi\s+(.+?)(?:Titik jemput|$)/i)?.[1]?.trim() ?? null;
  return { distance, duration, schedule, charter, fleet, baggage };
}

async function mapPool<T, R>(items: T[], limit: number, fn: (item: T, index: number) => Promise<R>) {
  const results: R[] = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const sitemap = await fetchText(`${BASE}/sitemap.xml`);
  const urls = [...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((m) => m[1].trim());
  console.log(`sitemap urls: ${urls.length}`);

  const pages = await mapPool(urls, CONCURRENCY, async (url, index) => {
    try {
      const html = await fetchText(url);
      if ((index + 1) % 50 === 0 || index === 0) console.log(`scraped ${index + 1}/${urls.length}`);
      return parsePage(url, html);
    } catch (error) {
      console.error("fail", url, error);
      return {
        url,
        path: new URL(url).pathname.replace(/\/$/, "") || "/",
        title: "",
        description: "",
        h1: "",
        canonical: url,
        priceText: null,
        priceValue: null,
        bodyText: "",
      } satisfies ScrapedPage;
    }
  });

  const byPath = Object.fromEntries(pages.map((p) => [p.path, p]));

  const travel = pages
    .filter((p) => p.path.startsWith("/travel/"))
    .map((p) => {
      const slug = p.path.replace("/travel/", "");
      const [originSlug, ...destParts] = slug.split("-");
      // origin/destination cannot be split reliably on first hyphen because names have hyphens.
      // Prefer H1: "Travel Padang ke Sibolga"
      const h1 = p.h1 || p.title;
      const routeMatch = h1.match(/Travel\s+(.+?)\s+ke\s+(.+)/i);
      const origin = routeMatch?.[1]?.trim() ?? slugToName(originSlug);
      const destination = routeMatch?.[2]?.trim() ?? slugToName(destParts.join("-"));
      const facts = extractFacts(p.bodyText);
      const reverseGuess = `${destination}-${origin}`
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");
      return {
        slug,
        path: p.path,
        origin,
        destination,
        title: p.title,
        description: p.description,
        h1: p.h1 || `Travel ${origin} ke ${destination}`,
        priceValue: p.priceValue,
        priceText: p.priceValue ? `Rp ${p.priceValue.toLocaleString("id-ID")} per penumpang` : "Tarif dikonfirmasi admin",
        ...facts,
        reverseSlug: reverseGuess,
        excerpt: p.bodyText.slice(0, 500),
      };
    });

  // Fix reverse slugs using actual route list
  const slugSet = new Set(travel.map((r) => r.slug));
  for (const route of travel) {
    const reverse = `${route.destination}-${route.origin}`
      .toLowerCase()
      .replace(/\s+/g, "-");
    route.reverseSlug = slugSet.has(reverse) ? reverse : "";
  }

  const regions = new Map<string, { slug: string; name: string; services: string[] }>();
  const servicePages: Record<string, unknown[]> = {
    "jasa-ambulance": [],
    "rental-mobil": [],
    "rental-hiace": [],
    "rental-bus-pariwisata": [],
    "rental-ambulance": [],
    "paket-wisata": [],
  };

  for (const page of pages) {
    for (const service of Object.keys(servicePages)) {
      if (page.path.startsWith(`/${service}/`)) {
        const slug = page.path.replace(`/${service}/`, "");
        servicePages[service].push({
          slug,
          path: page.path,
          title: page.title,
          description: page.description,
          h1: page.h1,
          priceValue: page.priceValue,
          priceText: page.priceText,
          excerpt: page.bodyText.slice(0, 700),
        });
        if (!slug.includes("/") && !["dalam-kota", "luar-kota", "avanza", "calya", "innova", "mewah", "alphard", "pajero", "harian", "bulanan", "tahunan", "towing", "drop-bandara", "sewa", "wisata", "antar-kota", "perusahaan", "keluarga", "study-tour", "instansi", "antar-pasien", "rumah-sakit", "antar-provinsi", "muara-tebo"].includes(slug)) {
          const current = regions.get(slug) ?? { slug, name: slugToName(slug), services: [] };
          if (!current.services.includes(service)) current.services.push(service);
          regions.set(slug, current);
        }
      }
    }
  }

  const payload = {
    scrapedAt: new Date().toISOString(),
    source: BASE,
    urlCount: urls.length,
    pages: pages.map((page) => ({
      url: page.url,
      path: page.path,
      title: page.title,
      description: page.description,
      h1: page.h1,
      canonical: page.canonical,
      priceText: page.priceText,
      priceValue: page.priceValue,
    })),
    travel,
    services: servicePages,
    regions: [...regions.values()].sort((a, b) => a.name.localeCompare(b.name, "id")),
    hubs: {
      home: byPath["/"] ?? null,
      routes: byPath["/rute-travel"] ?? null,
    },
  };

  await writeFile(join(OUT, "scraped.json"), JSON.stringify(payload));
  await writeFile(join(OUT, "routes.json"), JSON.stringify(travel, null, 2));
  await writeFile(join(OUT, "services.json"), JSON.stringify(servicePages, null, 2));
  await writeFile(join(OUT, "regions.json"), JSON.stringify(payload.regions, null, 2));
  console.log(`wrote ${travel.length} routes, ${payload.regions.length} regions`);
}

await main();

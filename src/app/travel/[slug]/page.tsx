import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { RouteCard } from "@/components/route-card";
import { Button } from "@/components/ui/button";
import { company, offices } from "@/data/company";
import { getRelatedRoutes, getReverseRoute, getRoute, routes } from "@/data/catalog";
import { confirmOr } from "@/lib/format";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import { absoluteUrl, pageMetadata, routeDescription, routeTitle } from "@/lib/seo";
import { routeMedia } from "@/lib/media";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) return {};
  const reverse = getReverseRoute(route);
  return pageMetadata({
    title: routeTitle(route.origin, route.destination, route.priceValue),
    description: routeDescription(
      route.origin,
      route.destination,
      route.priceText,
      reverse?.origin,
      reverse?.destination,
    ),
    path: route.path,
    image: `${route.path}/opengraph-image`,
  });
}

export default async function TravelRoutePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) notFound();

  const reverse = getReverseRoute(route);
  const related = getRelatedRoutes(route);
  const query = `travel ${route.origin} ke ${route.destination}`;
  const description = routeDescription(
    route.origin,
    route.destination,
    route.priceText,
    reverse?.origin,
    reverse?.destination,
  );
  const faqs = [
    {
      q: `Berapa harga ${query}?`,
      a: `${route.priceText}. Konfirmasi tarif terbaru ke admin sebelum berangkat.`,
    },
    {
      q: `Apakah ${query} bisa jemput di rumah?`,
      a: `Bisa. Layanan door to door. Kirim alamat jemput di ${route.origin} dan tujuan akhir di ${route.destination}.`,
    },
    {
      q: `Jam berapa ${query} berangkat?`,
      a: confirmOr(route.schedule, "Jam berangkat dikonfirmasi admin sesuai trayek dan tanggal."),
    },
    {
      q: `Berapa lama perjalanan ${route.origin} ke ${route.destination}?`,
      a: confirmOr(route.duration, "Lama tempuh dikonfirmasi admin."),
    },
    {
      q: `Bagaimana cara pesan ${query}?`,
      a: "Isi formulir di beranda atau chat WhatsApp. Kirim trayek, tanggal, jumlah penumpang, titik jemput, dan tujuan.",
    },
  ];

  const media = routeMedia(route.origin, route.destination);
  const facts = [
    ["Jarak", confirmOr(route.distance)],
    ["Lama tempuh", confirmOr(route.duration)],
    ["Jam berangkat", confirmOr(route.schedule)],
    ["Harga per penumpang", route.priceText],
    ["Carter", confirmOr(route.charter)],
    ["Armada", confirmOr(route.fleet, "Hiace, Innova Reborn, Avanza")],
    ["Bagasi", confirmOr(route.baggage, "Maksimal 10–15 kg per penumpang")],
    ["Layanan", "Door to door"],
  ];

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              name: route.h1,
              description,
              url: absoluteUrl(route.path),
              inLanguage: "id-ID",
              isPartOf: { "@id": `${absoluteUrl("/")}#website` },
            },
            serviceLd({
              name: route.h1,
              description,
              path: route.path,
              areaServed: [route.origin, route.destination],
              priceValue: route.priceValue,
              serviceType: "Travel antarkota",
            }),
            breadcrumbLd([
              { name: "Beranda", path: "/" },
              { name: "Rute Travel", path: "/rute-travel" },
              { name: route.h1, path: route.path },
            ]),
            faqLd(faqs),
          ],
        }}
      />
      <PageHero
        image={media.src}
        alt={media.alt}
        eyebrow={`Travel antarkota · ${route.origin} ke ${route.destination}`}
        title={route.h1}
        description={`${company.name} melayani ${query} dengan tarif ${route.priceText}. Penumpang dijemput di titik yang disepakati di ${route.origin} dan diantar ke alamat tujuan di ${route.destination}.`}
        crumbs={[
          { href: "/", label: "Beranda" },
          { href: "/rute-travel", label: "Rute Travel" },
          { href: route.path, label: route.h1 },
        ]}
      >
        <p className="text-3xl">{route.priceText}</p>
        {reverse ? (
          <p>
            <Link className="text-sm font-semibold text-primary underline-offset-4 hover:underline" href={reverse.path}>
              Buka rute balik: {reverse.h1} · {reverse.priceText}
            </Link>
          </p>
        ) : null}
        <div>
          <Button asChild className="h-11 px-5">
            <a href={waLink(company.whatsappPrimary, defaultWaText(route.h1))}>Pesan {route.h1}</a>
          </Button>
        </div>
      </PageHero>

      <section className="wrap py-12">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Ringkasan</p>
        <h2 className="mt-2 text-3xl">
          Travel {route.origin} ke {route.destination}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {company.name} melayani {query} dengan tarif {route.priceText}. Jam berangkat{" "}
          {confirmOr(route.schedule, "dikonfirmasi admin").replace(/\.$/, "")}. Lama tempuh{" "}
          {confirmOr(route.duration, "dikonfirmasi admin").replace(/\.$/, "")}.
          {reverse ? ` Rute balik tersedia: ${reverse.h1}.` : ""} Konfirmasi kursi sebelum berangkat.
        </p>
        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-border bg-card p-4">
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
              <dd className="mt-2 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-8 py-4 md:grid-cols-2">
        <div className="border-t border-border pt-5">
          <h2 className="text-2xl">Jemput di {route.origin}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Sampaikan alamat lengkap saat memesan. Penjemputan door to door mengikuti titik yang disepakati dengan admin: rumah, hotel, bandara, stasiun, terminal, atau pelabuhan.
          </p>
        </div>
        <div className="border-t border-border pt-5">
          <h2 className="text-2xl">Turun di {route.destination}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Pengantaran ke alamat tujuan di {route.destination} sesuai titik yang dikirim ke admin. Konfirmasi kursi dan tarif sebelum berangkat.
          </p>
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl">Rute terkait {route.origin} dan {route.destination}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          <Link className="font-semibold text-primary hover:underline" href="/rute-travel">Semua rute travel</Link>
          {" · "}
          <Link className="font-semibold text-primary hover:underline" href="/jasa-ambulance/padang">Ambulance Padang</Link>
          {" · "}
          <Link className="font-semibold text-primary hover:underline" href="/rental-mobil/padang">Rental mobil Padang</Link>
          {" · "}
          <Link className="font-semibold text-primary hover:underline" href="/kontak">Kontak dan kantor</Link>
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <RouteCard key={item.slug} route={item} />
          ))}
        </div>
      </section>

      <section className="wrap pb-8">
        <h2 className="mb-5 text-3xl">Kantor dan titik layanan</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {offices.map((office) => (
            <li key={office.id} className="border-t border-border pt-4">
              <h3 className="text-xl">{office.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{office.street}</p>
              <a
                className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                href={`https://www.google.com/maps/search/?api=1&query=${office.lat},${office.lng}`}
              >
                Lihat arah
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="wrap">
        <FaqList title={`Pertanyaan umum ${route.h1}`} items={faqs} />
      </div>
      <CtaBand title={`Pesan ${route.h1}`} text="Kirim tanggal, jumlah penumpang, dan titik jemput. Admin mengonfirmasi kursi dan tarif." topic={route.h1} />
    </main>
  );
}

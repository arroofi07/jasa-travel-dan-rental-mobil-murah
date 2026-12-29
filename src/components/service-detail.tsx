import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { RouteCard } from "@/components/route-card";
import { Button } from "@/components/ui/button";
import { company, offices } from "@/data/company";
import {
  getRegion,
  getRoutesForPlace,
  regionLabel,
  regionProvince,
  serviceMeta,
} from "@/data/catalog";
import type { ServiceKey, ServicePage } from "@/data/types";
import { breadcrumbLd, faqLd, serviceLd } from "@/lib/schema";
import { serviceMedia } from "@/lib/media";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export function ServiceDetail({
  service,
  page,
}: {
  service: ServiceKey;
  page: ServicePage;
}) {
  const meta = serviceMeta[service];
  const region = getRegion(page.slug);
  const place = region ? regionLabel(page.slug) : page.h1;
  const province = region ? regionProvince(page.slug) : "Sumatera";
  const relatedRoutes = region ? getRoutesForPlace(region.name, 6) : [];
  const media = serviceMedia(service);
  const faqs = [
    {
      q: `Apakah ${meta.serviceType.toLowerCase()} tersedia di ${place}?`,
      a: `${company.name} melayani ${meta.serviceType.toLowerCase()} untuk ${place}, ${province}. Ketersediaan unit, jadwal, dan tarif dikonfirmasi admin melalui WhatsApp ${company.phoneDisplay}.`,
    },
    {
      q: "Bagaimana cara memesan?",
      a:
        service === "jasa-ambulance" || service === "rental-ambulance"
          ? "Kirim tanggal, titik jemput, tujuan, dan jumlah penumpang ke admin. Sebutkan kondisi penumpang. Jika kondisi medis darurat, hubungi layanan darurat atau fasilitas kesehatan terdekat lebih dulu."
          : service === "paket-wisata"
            ? "Kirim tanggal, jumlah peserta, destinasi, dan kebutuhan hotel ke admin. Itinerary dikonfirmasi sebelum berangkat."
            : "Kirim tanggal, titik jemput, tujuan, dan jumlah penumpang ke admin. Kursi, unit, dan tarif dikonfirmasi sebelum berangkat.",
    },
    {
      q: "Apakah bisa door to door?",
      a: "Bisa. Sampaikan alamat lengkap. Penjemputan juga dilayani di bandara, stasiun, terminal, pelabuhan, hotel, dan rumah sesuai kesepakatan.",
    },
  ];

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            serviceLd({
              name: page.h1,
              description: page.description,
              path: page.path,
              areaServed: [place, province, "Sumatera"],
              priceValue: page.priceValue,
              serviceType: meta.serviceType,
            }),
            breadcrumbLd([
              { name: "Beranda", path: "/" },
              { name: meta.title, path: `/${service}` },
              { name: page.h1, path: page.path },
            ]),
            faqLd(faqs),
          ],
        }}
      />
      <PageHero
        image={media.src}
        alt={media.alt}
        eyebrow={`${meta.serviceType} · ${province}`}
        title={page.h1}
        description={page.description}
        crumbs={[
          { href: "/", label: "Beranda" },
          { href: `/${service}`, label: meta.title },
          { href: page.path, label: page.h1 },
        ]}
      >
        {region ? (
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Halaman ini khusus {meta.serviceType.toLowerCase()} di {place}, {province}.
            Pelanggan dapat dijemput di rumah, hotel, terminal, atau titik lain di {place},
            lalu dikonfirmasi admin sebelum berangkat. Kantor pusat tetap di Padang, dengan perwakilan Muara Tebo dan titik Sibolga.
          </p>
        ) : (
          <p className="max-w-2xl leading-relaxed text-muted-foreground">{page.excerpt.slice(0, 280)}</p>
        )}
        {page.priceText ? <p className="text-3xl">{page.priceText}</p> : <p className="text-3xl">Hubungi admin</p>}
        <div>
          <Button asChild className="h-11 px-5">
            <a href={waLink(company.whatsappPrimary, defaultWaText(page.h1))}>Pesan {page.h1}</a>
          </Button>
        </div>
      </PageHero>

      {region ? (
        <section className="wrap py-12">
          <h2 className="mb-6 text-3xl">Cakupan {place}</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="border-t border-border pt-5">
              <h3 className="text-2xl">Yang perlu disiapkan</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service === "paket-wisata"
                  ? `Tanggal, jumlah peserta, destinasi, dan kebutuhan hotel di ${place}.`
                  : service === "jasa-ambulance" || service === "rental-ambulance"
                    ? `Tanggal, titik jemput di ${place}, tujuan akhir, dan kondisi penumpang.`
                    : `Tanggal, jumlah penumpang, titik jemput di ${place}, dan tujuan akhir.`}
              </p>
            </div>
            <div className="border-t border-border pt-5">
              <h3 className="text-2xl">Layanan lain di {place}</h3>
              <p className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-sm leading-relaxed text-muted-foreground">
                {(region.services ?? [])
                  .filter((item) => item !== service)
                  .map((item) => (
                    <Link key={item} className="font-semibold text-primary hover:underline" href={`/${item}/${region.slug}`}>
                      {serviceMeta[item as ServiceKey].serviceType} {place}
                    </Link>
                  ))}
                <Link className="font-semibold text-primary hover:underline" href="/rute-travel">
                  Rute travel
                </Link>
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {relatedRoutes.length > 0 ? (
        <section className="wrap py-8">
          <h2 className="mb-5 text-3xl">Rute travel terkait {place}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedRoutes.map((route) => (
              <RouteCard key={route.slug} route={route} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="wrap py-8">
        <h2 className="mb-5 text-3xl">Kantor terkait</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {offices.map((office) => (
            <li key={office.id} className="border-t border-border pt-4">
              <h3 className="text-xl">{office.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{office.street}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="wrap">
        <FaqList title={`Pertanyaan umum ${page.h1}`} items={faqs} />
      </div>
      <CtaBand title={`Pesan ${page.h1}`} text="Kirim tanggal, titik jemput, dan tujuan. Admin mengonfirmasi unit dan tarif." topic={page.h1} />
    </main>
  );
}

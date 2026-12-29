import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { RegionDirectory } from "@/components/region-directory";
import { ServiceDetail } from "@/components/service-detail";
import { getServicePage, getServicePages, regionProvince, regions, serviceMeta } from "@/data/catalog";
import type { ServiceKey } from "@/data/types";
import { hubMedia, serviceMedia } from "@/lib/media";
import { breadcrumbLd } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function serviceHubPage(service: ServiceKey) {
  const meta = serviceMeta[service];
  const pages = getServicePages(service);
  const articles = pages.filter((page) => !regions.some((region) => region.slug === page.slug));
  const regionPages = pages.filter((page) => regions.some((region) => region.slug === page.slug));
  const media = hubMedia(service);

  return function HubPage() {
    return (
      <main>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              breadcrumbLd([
                { name: "Beranda", path: "/" },
                { name: meta.title, path: `/${service}` },
              ]),
              {
                "@type": "CollectionPage",
                name: meta.h1,
                description: meta.description,
                url: absoluteUrl(`/${service}`),
                mainEntity: {
                  "@type": "ItemList",
                  numberOfItems: pages.length,
                  itemListElement: pages.map((page, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    url: absoluteUrl(page.path),
                    name: page.h1,
                  })),
                },
              },
            ],
          }}
        />
        <PageHero
          image={media.src}
          alt={media.alt}
          eyebrow={meta.serviceType}
          title={meta.h1}
          description={meta.description}
          crumbs={[
            { href: "/", label: "Beranda" },
            { href: `/${service}`, label: meta.title },
          ]}
        />
        {articles.length > 0 ? (
          <section className="wrap py-12">
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Artikel</p>
            <h2 className="mt-2 mb-6 text-3xl md:text-4xl">Artikel layanan</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((page) => {
                const photo = serviceMedia(service);
                return (
                  <Link key={page.slug} href={page.path} className="group overflow-hidden rounded-xl border border-border bg-card">
                    <Image
                      src={photo.src}
                      alt={`${page.h1}, ${photo.alt}`}
                      width={1024}
                      height={682}
                      sizes="(max-width: 900px) 100vw, 380px"
                      className="h-auto w-full object-contain"
                    />
                    <div className="p-5">
                      <h3 className="text-2xl">{page.h1}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{page.description}</p>
                      <p className="mt-3 text-sm font-semibold">{page.priceText ?? "Hubungi admin"}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}
        <section className="wrap pb-12">
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Daerah</p>
          <h2 className="mt-2 text-3xl md:text-4xl">{meta.title} per daerah</h2>
          <p className="mt-2 mb-6 text-sm text-muted-foreground">Pilih kabupaten atau kota di Sumatera untuk membuka halaman daerah.</p>
          <RegionDirectory
            serviceLabel={meta.serviceType}
            items={regionPages.map((page) => ({
              slug: page.slug,
              path: page.path,
              h1: page.h1,
              name: regions.find((region) => region.slug === page.slug)?.name ?? page.h1,
              province: regionProvince(page.slug),
            }))}
          />
        </section>
        <CtaBand title={`Pesan ${meta.serviceType.toLowerCase()}`} text="Kirim tanggal, titik jemput, dan tujuan. Admin mengonfirmasi unit dan tarif." topic={meta.h1} />
      </main>
    );
  };
}

export function serviceHubMetadata(service: ServiceKey) {
  const meta = serviceMeta[service];
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/${service}`,
  });
}

export function serviceStaticParams(service: ServiceKey) {
  return getServicePages(service).map((page) => ({ slug: page.slug }));
}

export async function serviceSlugMetadata(service: ServiceKey, slug: string) {
  const page = getServicePage(service, slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title.replace(/\s*\|\s*Idola Tebo$/, ""),
    description: page.description,
    path: page.path,
  });
}

export function ServiceSlugPage({ service, slug }: { service: ServiceKey; slug: string }) {
  const page = getServicePage(service, slug);
  if (!page) notFound();
  return <ServiceDetail service={service} page={page} />;
}

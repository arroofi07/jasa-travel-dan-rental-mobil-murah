import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { RouteCard } from "@/components/route-card";
import { RouteDirectory } from "@/components/route-directory";
import { getFeaturedRoutes, routes } from "@/data/catalog";
import { breadcrumbLd } from "@/lib/schema";
import { hubMedia } from "@/lib/media";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Rute travel Sumatera: Padang, Medan, Palembang, Jambi",
  description:
    "Daftar lengkap rute travel CV Idola Tebo Wisata, termasuk travel Padang ke Medan, travel Medan ke Padang, travel Padang ke Palembang, dan rute balik lain di Sumatera.",
  path: "/rute-travel",
});

export default function RoutesHubPage() {
  const featured = getFeaturedRoutes();
  const media = hubMedia("rute-travel");

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbLd([
              { name: "Beranda", path: "/" },
              { name: "Rute Travel", path: "/rute-travel" },
            ]),
            {
              "@type": "CollectionPage",
              name: "Rute travel seluruh Sumatera",
              url: absoluteUrl("/rute-travel"),
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: routes.length,
                itemListElement: routes.map((route, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  url: absoluteUrl(route.path),
                  name: route.h1,
                })),
              },
            },
          ],
        }}
      />
      <PageHero
        image={media.src}
        alt={media.alt}
        eyebrow="Travel antarkota"
        title="Rute travel seluruh Sumatera"
        description="Travel antarkota CV Idola Tebo Wisata ke kota dan kabupaten di Sumatera. Setiap trayek punya halaman sendiri, termasuk travel Padang ke Medan, travel Medan ke Padang, dan travel Padang ke Palembang."
        crumbs={[
          { href: "/", label: "Beranda" },
          { href: "/rute-travel", label: "Rute Travel" },
        ]}
      >
        <p className="text-sm text-muted-foreground">{routes.length} artikel rute tersedia untuk dipesan via WhatsApp.</p>
      </PageHero>

      <section className="wrap py-12">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Unggulan</p>
        <h2 className="mt-2 text-3xl md:text-4xl">Trayek yang paling sering dipesan</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
      </section>

      <section className="wrap pb-12">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Direktori</p>
        <h2 className="mt-2 mb-6 text-3xl md:text-4xl">Cari rute, lalu buka tarif</h2>
        <RouteDirectory
          routes={routes.map((route) => ({
            slug: route.slug,
            path: route.path,
            origin: route.origin,
            destination: route.destination,
            h1: route.h1,
            priceText: route.priceText,
          }))}
        />
      </section>

      <CtaBand title="Belum menemukan trayek?" text="Kirim kota asal dan tujuan ke admin. Kursi dan tarif dikonfirmasi sebelum berangkat." />
    </main>
  );
}

import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { RouteCard } from "@/components/route-card";
import { getFeaturedRoutes } from "@/data/catalog";
import { hubMedia } from "@/lib/media";
import { breadcrumbLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Promo travel dan rental",
  description:
    "Tarif trayek unggulan CV Idola Tebo Wisata: travel Padang ke Sibolga, Medan, Palembang, Jambi, dan rute balik. Konfirmasi tarif ke admin.",
  path: "/promo",
});

export default function PromoPage() {
  const featured = getFeaturedRoutes();
  const media = hubMedia("promo");

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbLd([
            { name: "Beranda", path: "/" },
            { name: "Promo", path: "/promo" },
          ]),
        }}
      />
      <PageHero
        image={media.src}
        alt={media.alt}
        eyebrow="Tarif tercatat"
        title="Promo trayek unggulan"
        description="Tarif yang tercatat di situs. Konfirmasi harga terbaru ke admin sebelum berangkat karena promo dan ketersediaan kursi bisa berubah."
        crumbs={[
          { href: "/", label: "Beranda" },
          { href: "/promo", label: "Promo" },
        ]}
      />
      <section className="wrap py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
      </section>
      <CtaBand title="Konfirmasi promo hari ini" text="Harga dan kursi bisa berubah. Chat admin sebelum transfer atau berangkat." />
    </main>
  );
}

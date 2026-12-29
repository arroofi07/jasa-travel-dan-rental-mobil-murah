import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { flyerMedia, hubMedia } from "@/lib/media";
import { breadcrumbLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Galeri armada",
  description:
    "Galeri armada Hiace, Innova, Avanza, dan destinasi Sumatera yang dilayani CV Idola Tebo Wisata.",
  path: "/galeri",
});

export default function GalleryPage() {
  const media = hubMedia("galeri");

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbLd([
            { name: "Beranda", path: "/" },
            { name: "Galeri", path: "/galeri" },
          ]),
        }}
      />
      <PageHero
        image={media.src}
        alt={media.alt}
        eyebrow="Armada dan destinasi"
        title="Galeri armada"
        description="Hiace, Innova Reborn, Avanza, dan layanan travel CV Idola Tebo Wisata."
        crumbs={[
          { href: "/", label: "Beranda" },
          { href: "/galeri", label: "Galeri" },
        ]}
      />
      <section className="wrap py-12">
        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={flyerMedia.src}
            alt="Armada Hiace dan Innova Reborn CV Idola Tebo Wisata"
            width={flyerMedia.width}
            height={flyerMedia.height}
            sizes="(max-width: 900px) 100vw, 1100px"
            className="h-auto w-full object-contain"
          />
          <figcaption className="px-4 py-3 text-sm text-muted-foreground">
            Hiace, Innova Reborn, travel antar kota, dan rental mobil CV Idola Tebo Wisata.
          </figcaption>
        </figure>
      </section>
      <CtaBand title="Lihat unit langsung" text="Tanyakan ketersediaan Hiace, Innova, atau Avanza untuk tanggal perjalanan Anda." />
    </main>
  );
}

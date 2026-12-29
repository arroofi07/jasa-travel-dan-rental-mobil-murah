import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { company, offices, serviceHubs } from "@/data/company";
import { flyerMedia, hubMedia } from "@/lib/media";
import { breadcrumbLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tentang kami",
  description:
    "CV Idola Tebo Wisata, solusi transportasi masa kini. Travel antarkota Sumatera, rental mobil, Hiace, bus, paket wisata, kirim paket, dan ambulans.",
  path: "/tentang",
});

export default function AboutPage() {
  const media = hubMedia("tentang");

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbLd([
            { name: "Beranda", path: "/" },
            { name: "Tentang", path: "/tentang" },
          ]),
        }}
      />
      <PageHero
        image={media.src}
        alt={media.alt}
        eyebrow={company.tagline}
        title={`Tentang ${company.name}`}
        description={`${company.tagline}. Melayani travel antarkota di Sumatera sampai tingkat kecamatan, rental mobil, paket wisata, drop bandara, kirim paket, dan ambulans.`}
        crumbs={[
          { href: "/", label: "Beranda" },
          { href: "/tentang", label: "Tentang" },
        ]}
      />
      <article className="wrap grid items-start gap-10 py-12 lg:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Cara kami bekerja</p>
          <h2 className="mt-2 text-3xl md:text-4xl">Door to door, dikonfirmasi admin</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Pilih rute, sampaikan titik jemput, lalu konsultasikan perjalanan lewat WhatsApp. Admin mengonfirmasi kursi, jadwal, dan tarif.
          </p>
          <ul className="mt-6 grid gap-3 text-sm">
            {["Travel door to door", "Beberapa admin WhatsApp", "Hiace, Innova, Avanza, Calya", "Kantor Padang dan perwakilan Tebo"].map((item) => (
              <li key={item} className="border-t border-border pt-3">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/rute-travel">Lihat rute</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/kontak">Hubungi kami</Link>
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={flyerMedia.src}
            alt={`Armada ${company.name}`}
            width={flyerMedia.width}
            height={flyerMedia.height}
            sizes="(max-width: 900px) 100vw, 50vw"
            className="h-auto w-full object-contain"
          />
        </div>
      </article>
      <section className="wrap pb-12">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Layanan</p>
        <h2 className="mt-2 mb-6 text-3xl">Yang bisa dipesan</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {serviceHubs.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-xl border border-border bg-card p-5 transition hover:bg-muted">
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap pb-12">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Kantor</p>
        <h2 className="mt-2 mb-6 text-3xl">Titik layanan</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {offices.map((office) => (
            <div key={office.id} className="border-t border-border pt-4">
              <h3 className="text-xl">{office.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {office.street}, {office.locality}, {office.region}.
              </p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}

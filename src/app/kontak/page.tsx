import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { LoketList } from "@/components/loket-list";
import { PageHero } from "@/components/page-hero";
import { admins, company } from "@/data/company";
import { hubMedia } from "@/lib/media";
import { breadcrumbLd } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Kontak CV Idola Tebo Wisata Padang",
  description:
    "Hubungi CV Idola Tebo Wisata. Kantor pusat Jl. By Pass SP 4 Ketaping, Padang. WhatsApp 0813-7466-1216.",
  path: "/kontak",
});

export default function ContactPage() {
  const media = hubMedia("kontak");
  const primary = admins[0];
  const others = admins.slice(1);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              name: `Kontak ${company.name}`,
              url: absoluteUrl("/kontak"),
            },
            breadcrumbLd([
              { name: "Beranda", path: "/" },
              { name: "Kontak", path: "/kontak" },
            ]),
          ],
        }}
      />
      <PageHero
        image={media.src}
        alt={media.alt}
        eyebrow="WhatsApp dan kantor"
        title={`Kontak ${company.name}`}
        description="Nomor alternatif lain apabila salah satu admin slow respon."
        crumbs={[
          { href: "/", label: "Beranda" },
          { href: "/kontak", label: "Kontak" },
        ]}
      />
      <section className="wrap py-12">
        <a
          className="block rounded-xl bg-ink px-6 py-8 text-[#f4efe6] md:px-10"
          href={waLink(primary.wa, defaultWaText())}
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="text-xs tracking-[0.18em] text-[#d8d0c4] uppercase">{primary.name}</p>
          <strong className="font-heading mt-2 block text-4xl md:text-5xl">{primary.phone}</strong>
          <span className="mt-3 inline-block text-sm">Chat WhatsApp</span>
        </a>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((admin) => (
            <a
              className="rounded-xl border border-border bg-background p-5 transition hover:bg-card"
              key={`${admin.short}-${admin.phone}`}
              href={waLink(admin.wa, defaultWaText())}
              target="_blank"
              rel="noopener noreferrer"
            >
              <small className="text-muted-foreground">{admin.name}</small>
              <strong className="mt-1 block text-lg">{admin.phone}</strong>
              <span className="mt-2 block text-sm font-semibold text-primary">Chat WhatsApp</span>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap pb-12">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Loket</p>
        <h2 className="mt-2 mb-6 text-3xl md:text-4xl">Kantor dan titik layanan</h2>
        <LoketList />
      </section>
      <CtaBand title="Chat admin sekarang" text="Kirim trayek, tanggal, dan titik jemput. Admin mengonfirmasi kursi dan tarif." />
    </main>
  );
}

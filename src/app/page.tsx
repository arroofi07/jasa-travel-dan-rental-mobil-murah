import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { LoketList } from "@/components/loket-list";
import { RouteCard } from "@/components/route-card";
import { RoutePicker } from "@/components/route-picker";
import { Button } from "@/components/ui/button";
import { admins, company, homeFaqs, serviceHubs } from "@/data/company";
import { bookingRouteGroups, getFeaturedReturnRoutes, getFeaturedRoutes, groupedRouteOptions } from "@/data/catalog";
import { flyerMedia, homeHeroMedia } from "@/lib/media";
import { faqLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export const metadata = {
  ...pageMetadata({
    title: "Travel Padang, Medan, Palembang, dan trayek Sumatera | Idola Tebo",
    description:
      "Travel Padang ke Sibolga, Medan, Palembang, Jambi, dan rute balik seperti travel Medan ke Padang. Door to door, rental Hiace, paket wisata, dan ambulans. WhatsApp 0813-7466-1216.",
    path: "/",
  }),
  title: {
    absolute: "Travel Padang, Medan, Palembang, dan trayek Sumatera | Idola Tebo",
  },
};

const destinations = [
  { href: "/travel/padang-sibolga", region: "Pesisir barat", name: "Sibolga", text: "Padang ke Sibolga Rp210.000" },
  { href: "/rental-mobil/padang", region: "Sumatera Barat", name: "Padang", text: "Kantor pusat Ketaping" },
  { href: "/paket-wisata/bukittinggi", region: "Sumatera Barat", name: "Bukittinggi", text: "Jam Gadang dan wisata" },
  { href: "/travel/padang-palembang", region: "Sumatera Selatan", name: "Palembang", text: "Padang ke Palembang Rp480.000" },
  { href: "/travel/padang-medan", region: "Sumatera Utara", name: "Medan", text: "Padang ke Medan Rp400.000" },
  { href: "/travel/padang-jambi", region: "Jambi", name: "Jambi", text: "Padang ke Jambi Rp300.000" },
];

const fleet = [
  { title: "Hiace Premio", text: "Unit Hiace untuk trayek jauh seperti Padang ke Sibolga." },
  { title: "Armada harian", text: "Hiace, Innova, Avanza, dan unit rental." },
  { title: "Siap jalan", text: "Armada untuk travel reguler dan sewa plus sopir." },
];

const steps = [
  { title: "Pilih layanan", text: "Travel, rental, wisata, paket, atau ambulans." },
  { title: "Isi rute", text: "Tentukan trayek, tanggal, dan jumlah penumpang." },
  { title: "Kirim WhatsApp", text: "Kirim data ke admin lewat formulir atau chat." },
  { title: "Konfirmasi", text: "Admin mengunci jadwal dan harga." },
  { title: "Berangkat", text: "Naik armada CV Idola Tebo Wisata." },
];

export default function HomePage() {
  const featured = getFeaturedRoutes();
  const returns = getFeaturedReturnRoutes();

  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", ...faqLd([...homeFaqs]) }} />

      <section className="relative isolate min-h-[78svh] overflow-hidden md:min-h-[88vh]">
        <Image
          src={homeHeroMedia.src}
          alt={homeHeroMedia.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14110e]/88 via-[#14110e]/35 to-[#14110e]/20" />
        <div className="wrap relative flex min-h-[78svh] flex-col justify-end gap-8 py-10 pb-28 text-white md:min-h-[88vh] md:py-16 md:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] text-white/75 uppercase">Travel Sumatera · Door to door</p>
            <h1 className="mt-4 text-5xl leading-[0.95] md:text-7xl">Travel antarkota Sumatera</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85">
              {company.name} melayani travel Padang ke Sibolga, Medan, Palembang, Jambi, serta rute balik seperti travel Medan ke Padang dan travel Palembang ke Padang.
              Ada rental Hiace, paket wisata, kirim paket, drop bandara, dan ambulans.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild className="h-11 bg-white px-5 text-[#14110e] hover:bg-white/90">
                <Link href="/#pesan">Pesan perjalanan</Link>
              </Button>
              <Button asChild variant="outline" className="h-11 border-white/40 bg-transparent px-5 text-white hover:bg-white/10 hover:text-white">
                <a href={waLink(company.whatsappPrimary, defaultWaText())} target="_blank" rel="noopener noreferrer">
                  WhatsApp {company.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
          <div className="max-w-3xl rounded-xl border border-white/15 bg-[#14110e]/55 p-4 backdrop-blur-md md:p-5">
            <p className="mb-3 text-sm text-white/80">Cari trayek, lalu buka halaman tarif.</p>
            <RoutePicker groups={groupedRouteOptions()} tone="onDark" />
          </div>
        </div>
      </section>

      <section className="wrap py-14" aria-labelledby="layanan-kami">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Layanan</p>
            <h2 id="layanan-kami" className="mt-2 text-3xl md:text-4xl">Dari Padang ke seluruh Sumatera</h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {serviceHubs.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-xl border border-border bg-card p-6 transition hover:bg-muted">
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap py-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Trayek</p>
            <h2 className="mt-2 text-3xl md:text-4xl">Harga yang tercatat</h2>
            <p className="mt-2 text-sm text-muted-foreground">Tarif per penumpang. Konfirmasi ke admin sebelum berangkat.</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/rute-travel">Lihat semua tujuan</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
      </section>

      <section className="wrap py-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Rute balik</p>
            <h2 className="mt-2 text-3xl md:text-4xl">Kembali ke Padang</h2>
            <p className="mt-2 text-sm text-muted-foreground">Termasuk travel Medan ke Padang dan travel Palembang ke Padang.</p>
          </div>
          <Button asChild variant="outline">
            <Link href="/rute-travel">Semua rute balik</Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {returns.map((route) => (
            <RouteCard key={route.slug} route={route} />
          ))}
        </div>
      </section>

      <section className="wrap py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Destinasi</p>
            <h2 className="mt-2 text-3xl md:text-4xl">Kota yang sering dituju</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/rute-travel">Semua rute</Link>
          </Button>
        </div>
        <div className="grid gap-3 md:grid-cols-6 md:grid-rows-2">
          {destinations.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              className={`group relative isolate min-h-56 overflow-hidden rounded-xl ${index === 0 || index === 1 ? "md:col-span-3 md:min-h-80" : "md:col-span-2"}`}
            >
              <Image src={homeHeroMedia.src} alt={`${item.name}, ${homeHeroMedia.alt}`} fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <small className="text-xs tracking-[0.16em] text-white/75 uppercase">{item.region}</small>
                <h3 className="mt-1 text-3xl">{item.name}</h3>
                <p className="text-sm text-white/80">{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap py-8">
        <BookingForm groups={bookingRouteGroups()} defaultRoute="padang-sibolga" />
      </section>

      <section className="wrap py-8">
        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={flyerMedia.src}
            alt={flyerMedia.alt}
            width={flyerMedia.width}
            height={flyerMedia.height}
            sizes="(max-width: 900px) 100vw, 1100px"
            className="h-auto w-full object-contain"
          />
          <figcaption className="px-4 py-3 text-sm text-muted-foreground">
            CV Idola Tebo Wisata melayani travel antar kota, rental mobil, Hiace, dan Innova Reborn. Kantor Jl. By Pass SP 4 Ketaping, Padang. WhatsApp 0813-7466-1216.
          </figcaption>
        </figure>
      </section>

      <section className="wrap py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Armada</p>
            <h2 className="mt-2 text-3xl md:text-4xl">Unit yang berangkat</h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/galeri">Lihat galeri</Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {fleet.map((item) => (
            <figure key={item.title}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted">
                <Image src={homeHeroMedia.src} alt={`${item.title}, ${homeHeroMedia.alt}`} fill sizes="(max-width: 900px) 100vw, 380px" className="object-cover" />
              </div>
              <figcaption className="pt-4">
                <h3 className="text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 text-white">
        <Image src={homeHeroMedia.src} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#14110e]/72" />
        <div className="wrap relative">
          <p className="text-xs tracking-[0.18em] text-white/70 uppercase">Cara pesan</p>
          <h2 className="mt-2 text-3xl md:text-4xl">Lima langkah sampai berangkat</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="font-heading text-3xl text-white/50">0{index + 1}</span>
                <h3 className="mt-3 text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-16 lg:grid-cols-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl md:aspect-[5/4]">
          <Image src={homeHeroMedia.src} alt={homeHeroMedia.alt} fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" />
        </div>
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Tentang</p>
          <h2 className="mt-2 text-3xl md:text-4xl">{company.name}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {company.tagline}. Melayani travel antarkota di Sumatera sampai tingkat kecamatan, rental mobil, paket wisata, drop bandara, kirim paket, dan ambulans.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Pilih rute, sampaikan titik jemput, lalu konsultasikan perjalanan lewat WhatsApp. Admin mengonfirmasi kursi, jadwal, dan tarif.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">Kantor pusat Jl. By Pass SP 4 Ketaping, Padang. Perwakilan Muara Tebo dan titik Sibolga.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/tentang">Tentang kami</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/kontak">Lihat kontak</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="wrap py-10" id="loket">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Loket</p>
        <h2 className="mt-2 mb-6 text-3xl md:text-4xl">Kantor dan titik layanan</h2>
        <LoketList />
      </section>

      <div className="wrap">
        <FaqList title="Pertanyaan Umum" items={[...homeFaqs]} />
      </div>

      <section className="wrap mb-8 rounded-xl bg-ink px-6 py-10 text-[#f4efe6] md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-3xl">Siap berangkat dari Padang?</h2>
            <p className="mt-2 text-sm text-[#d8d0c4]">Chat admin untuk kursi, jadwal, dan tarif terbaru.</p>
          </div>
          <div className="grid w-full max-w-xl gap-2 sm:grid-cols-2">
            {admins.map((admin) => (
              <a
                key={`${admin.short}-${admin.phone}`}
                className="rounded-xl border border-white/10 px-3 py-2 text-sm hover:border-white/30"
                href={waLink(admin.wa, defaultWaText())}
                target="_blank"
                rel="noopener noreferrer"
              >
                <small className="block text-[#b7ad9f]">{admin.name}</small>
                <strong>{admin.phone}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

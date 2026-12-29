import Image from "next/image";
import Link from "next/link";
import { admins, company, featuredReturnRouteSlugs, featuredRouteSlugs, offices, serviceHubs } from "@/data/company";
import { getRoute } from "@/data/catalog";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-[#d8d0c4]">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5 text-[#f4efe6]">
            <Image src="/itw/logo.png" alt={`Logo ${company.name}`} width={44} height={44} className="size-11 rounded-full object-cover" />
            <span className="leading-tight">
              <span className="font-heading block text-lg">CV Idola Tebo</span>
              <span className="block text-xs tracking-[0.18em] uppercase">Wisata</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            {company.name}. {company.tagline}. Travel antarkota, rental, wisata, kirim paket, dan ambulans.
          </p>
          {offices.map((office) => (
            <p key={office.id} className="mt-2 text-sm">
              <Link href="/kontak" className="hover:text-white">
                {office.name}: {office.street}, {office.locality}.
              </Link>
            </p>
          ))}
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a href={company.social.facebook} className="hover:text-white">Facebook</a>
            <a href={company.social.instagram} className="hover:text-white">Instagram</a>
            <a href={company.social.youtube} className="hover:text-white">YouTube</a>
            <a href={company.social.googleReview} className="hover:text-white">Ulasan Google</a>
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm tracking-[0.14em] text-[#f4efe6] uppercase">Rute Travel</h3>
          <div className="grid gap-2 text-sm">
            <Link href="/rute-travel" className="hover:text-white">Semua rute travel</Link>
            {[...featuredRouteSlugs, ...featuredReturnRouteSlugs].map((slug) => {
              const route = getRoute(slug);
              return (
                <Link key={slug} href={`/travel/${slug}`} className="hover:text-white">
                  {route ? `${route.origin} ke ${route.destination}` : slug}
                </Link>
              );
            })}
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm tracking-[0.14em] text-[#f4efe6] uppercase">Kategori</h3>
          <div className="grid gap-2 text-sm">
            {serviceHubs.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.title}
              </Link>
            ))}
            <Link href="/galeri" className="hover:text-white">Galeri</Link>
            <Link href="/promo" className="hover:text-white">Promo</Link>
            <Link href="/tentang" className="hover:text-white">Tentang kami</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm tracking-[0.14em] text-[#f4efe6] uppercase">Bantuan</h3>
          <div className="grid gap-2 text-sm">
            <Link href="/kontak" className="hover:text-white">Kontak</Link>
            <Link href="/#faq" className="hover:text-white">Pertanyaan umum</Link>
            <Link href="/#pesan" className="hover:text-white">Pesan perjalanan</Link>
            <Link href="/rute-travel" className="hover:text-white">Cari rute</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm tracking-[0.14em] text-[#f4efe6] uppercase">WhatsApp</h3>
          <div className="grid gap-2 text-sm">
            {admins.map((admin) => (
              <a
                key={`${admin.short}-${admin.phone}`}
                href={waLink(admin.wa, defaultWaText())}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                <small className="block text-[#9c9388]">{admin.name}</small>
                <span className="font-semibold text-[#f4efe6]">{admin.phone}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-4 text-xs text-[#9c9388]">
        <span>© 2026 {company.name}.</span>
        <span>Padang · Sumatera</span>
      </div>
    </footer>
  );
}

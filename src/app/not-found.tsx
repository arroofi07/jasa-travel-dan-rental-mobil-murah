import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { flyerMedia } from "@/lib/media";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main>
      <PageHero
        image={flyerMedia.src}
        alt={flyerMedia.alt}
        eyebrow="404"
        title="Halaman tidak ditemukan"
        description="Rute atau layanan yang Anda cari belum ada di situs ini."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild className="h-11 px-5">
            <Link href="/">Kembali ke beranda</Link>
          </Button>
          <Button asChild variant="outline" className="h-11 px-5">
            <Link href="/rute-travel">Lihat semua rute</Link>
          </Button>
        </div>
      </PageHero>
    </main>
  );
}

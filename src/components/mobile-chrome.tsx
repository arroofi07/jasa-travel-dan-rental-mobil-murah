"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUp, Home, Map, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/company";
import { defaultWaText, waLink } from "@/lib/whatsapp";

export function MobileChrome({ topic }: { topic?: string }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {showTop ? (
        <Button
          type="button"
          size="icon"
          className="fixed left-4 bottom-[5.5rem] z-40 size-11 rounded-full shadow-lg md:right-4 md:left-auto md:bottom-20"
          aria-label="Kembali ke atas"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
        </Button>
      ) : null}
      <a
        className="fixed right-4 bottom-[5.5rem] z-40 inline-flex size-12 items-center justify-center rounded-full bg-[#128c4a] text-white shadow-lg md:bottom-6 md:h-auto md:w-auto md:gap-2 md:px-4 md:py-3 md:text-sm md:font-semibold"
        href={waLink(company.whatsappPrimary, defaultWaText(topic))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <MessageCircle className="size-5 md:size-4" />
        <span className="hidden md:inline">WhatsApp</span>
      </a>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-background/95 px-1 py-2 text-[11px] font-semibold backdrop-blur md:hidden"
        aria-label="Navigasi cepat"
      >
        <Link href="/" className="flex flex-col items-center gap-1 py-1 text-muted-foreground">
          <Home className="size-4" />
          Beranda
        </Link>
        <Link href="/rute-travel" className="flex flex-col items-center gap-1 py-1 text-muted-foreground">
          <Map className="size-4" />
          Rute
        </Link>
        <a
          href={waLink(company.whatsappPrimary, defaultWaText(topic))}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-1 text-primary"
        >
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
        <Link href="/paket-wisata" className="flex flex-col items-center gap-1 py-1 text-muted-foreground">
          <Map className="size-4" />
          Wisata
        </Link>
        <Link href="/kontak" className="flex flex-col items-center gap-1 py-1 text-muted-foreground">
          <Phone className="size-4" />
          Kontak
        </Link>
      </nav>
    </>
  );
}

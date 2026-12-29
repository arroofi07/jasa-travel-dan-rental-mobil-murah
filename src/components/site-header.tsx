"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Moon, Phone, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { company, navItems } from "@/data/company";
import { defaultWaText, waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 w-full max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 md:h-[4.75rem]">
        <div className="flex items-center gap-2">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="2xl:hidden" aria-label="Buka menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[min(20rem,88vw)]">
            <SheetHeader>
              <SheetTitle>{company.shortName}</SheetTitle>
              <SheetDescription>{company.tagline}</SheetDescription>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4" aria-label="Navigasi seluler">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted",
                    pathname === item.href && "bg-muted text-primary",
                  )}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2 p-4">
              <Button asChild className="h-10">
                <Link href="/#pesan" onClick={() => setOpen(false)}>
                  Pesan perjalanan
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-10">
                <a href={waLink(company.whatsappPrimary, defaultWaText())} target="_blank" rel="noopener noreferrer">
                  WhatsApp {company.phoneDisplay}
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${company.name}, ke beranda`}>
          <Image src="/itw/logo.png" alt="" width={44} height={44} className="size-10 rounded-full object-cover md:size-11" priority />
          <span className="hidden leading-tight whitespace-nowrap sm:block">
            <span className="font-heading block text-base md:text-lg">CV Idola Tebo</span>
            <span className="block text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Wisata</span>
          </span>
        </Link>
        </div>

        <nav className="hidden min-w-0 items-center justify-center gap-0.5 2xl:flex" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-2 py-1.5 text-[13px] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
                pathname === item.href && "text-foreground",
              )}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9"
            aria-label="Ganti tema"
            onClick={toggleTheme}
          >
            <Moon className="dark:hidden" />
            <Sun className="hidden dark:block" />
          </Button>
          <Button asChild variant="outline" className="hidden h-9 md:inline-flex">
            <a href={waLink(company.whatsappPrimary, defaultWaText())} target="_blank" rel="noopener noreferrer">
              <Phone />
              <span className="hidden lg:inline">{company.phoneDisplay}</span>
              <span className="lg:hidden">WhatsApp</span>
            </a>
          </Button>
          <Button asChild className="hidden h-9 lg:inline-flex">
            <Link href="/#pesan">Pesan via WhatsApp</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

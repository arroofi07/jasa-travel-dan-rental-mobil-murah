"use client";

import { useMemo, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { admins, company } from "@/data/company";
import { bookingWaText, defaultWaText, waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const services = ["Travel", "Rental", "Wisata", "Paket", "Ambulans", "Drop"] as const;

export function BookingForm({
  groups,
  defaultRoute,
}: {
  groups: { origin: string; routes: { slug: string; label: string; priceText?: string }[] }[];
  defaultRoute?: string;
}) {
  const routes = groups.flatMap((group) => group.routes);
  const [service, setService] = useState<(typeof services)[number]>("Travel");
  const [route, setRoute] = useState(defaultRoute ?? routes[0]?.slug ?? "");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [note, setNote] = useState("");

  const selected = routes.find((item) => item.slug === route);
  const href = useMemo(
    () =>
      waLink(
        company.whatsappPrimary,
        bookingWaText({
          service,
          route: selected?.label ?? route,
          date,
          passengers: String(passengers),
          note,
        }),
      ),
    [service, route, date, passengers, note, selected],
  );

  return (
    <form
      id="pesan"
      className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.8fr)]"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(href, "_blank", "noopener,noreferrer");
      }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-3xl">Pesan perjalanan</CardTitle>
          <CardDescription>Pilih layanan, lalu kirim ke admin. Jadwal dikunci setelah dikonfirmasi.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6" role="tablist" aria-label="Layanan">
            {services.map((item) => (
              <button
                key={item}
                type="button"
                className={cn(
                  "rounded-xl border px-2 py-2 text-xs font-semibold transition-colors",
                  service === item
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-muted",
                )}
                onClick={() => setService(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            Pilihan rute
            <select
              value={route}
              onChange={(event) => setRoute(event.target.value)}
              className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {groups.map((group) => (
                <optgroup key={group.origin} label={`Dari ${group.origin}`}>
                  {group.routes.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium">
              Tanggal berangkat
              <Input type="date" lang="id-ID" className="h-11" value={date} onChange={(event) => setDate(event.target.value)} />
            </label>
            <div className="grid gap-1.5 text-sm font-medium">
              Penumpang
              <div className="flex h-11 items-center overflow-hidden rounded-lg border border-input">
                <Button
                  type="button"
                  variant="ghost"
                  className="h-11 rounded-none px-4"
                  aria-label="Kurangi penumpang"
                  onClick={() => setPassengers((value) => Math.max(1, value - 1))}
                >
                  −
                </Button>
                <output className="flex-1 text-center text-base font-semibold">{passengers}</output>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-11 rounded-none px-4"
                  aria-label="Tambah penumpang"
                  onClick={() => setPassengers((value) => value + 1)}
                >
                  +
                </Button>
              </div>
            </div>
          </div>
          <label className="grid gap-1.5 text-sm font-medium">
            Catatan
            <Textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Titik jemput, tujuan akhir, atau permintaan lain"
            />
          </label>
          <p className="rounded-xl bg-secondary px-3 py-2 text-sm text-secondary-foreground">
            Tarif {selected?.priceText ?? "dikonfirmasi admin"}. Carter satu mobil dikonfirmasi admin. Konfirmasi tarif terbaru sebelum berangkat.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-ink text-[#f4efe6] ring-0">
        <CardHeader>
          <CardDescription className="text-[#d8d0c4]">{selected?.label ?? "Pilih rute"}</CardDescription>
          <CardTitle className="font-heading text-4xl text-[#f4efe6]">
            {selected?.priceText?.replace(" per penumpang", "") ?? "Hubungi admin"}
          </CardTitle>
          <CardDescription className="text-[#d8d0c4]">
            {passengers} penumpang · {selected?.priceText ?? "tarif dikonfirmasi admin"}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <Button type="submit" className="h-12 bg-[#128c4a] text-white hover:bg-[#0d6e3a]">
            <MessageCircle />
            Kirim ke WhatsApp
          </Button>
          <p className="text-xs text-[#d8d0c4]">Nomor utama · {company.phoneDisplay}</p>
          <div className="grid grid-cols-2 gap-2">
            {admins
              .filter((admin) => !admin.primary)
              .map((admin) => (
                <a
                  key={`${admin.short}-${admin.phone}`}
                  href={waLink(admin.wa, defaultWaText(selected?.label))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/15 px-3 py-2 text-xs hover:border-white/40"
                >
                  <small className="block text-[#b7ad9f]">{admin.name}</small>
                  <strong>{admin.phone}</strong>
                </a>
              ))}
          </div>
        </CardContent>
      </Card>
    </form>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { offices } from "@/data/company";

export function LoketList() {
  const [copied, setCopied] = useState<string | null>(null);

  return (
    <div className="grid gap-5">
      {offices.map((office) => {
        const maps = `https://www.google.com/maps/search/?api=1&query=${office.lat},${office.lng}`;
        const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${office.lng - 0.03}%2C${office.lat - 0.02}%2C${office.lng + 0.03}%2C${office.lat + 0.02}&layer=mapnik&marker=${office.lat}%2C${office.lng}`;
        const address = `${office.street}, ${office.locality}, ${office.region}`;
        return (
          <Card key={office.id} className="grid gap-0 overflow-hidden rounded-none py-0 md:grid-cols-[1.2fr_0.8fr]">
            <div className="min-h-72 bg-muted">
              <iframe title={`Peta ${office.name}`} src={embed} loading="lazy" className="h-full min-h-72 w-full border-0" />
            </div>
            <div className="grid content-start gap-3 p-5">
              <p className="text-xs font-semibold tracking-wide text-primary uppercase">{office.name}</p>
              <h3 className="text-2xl">{office.street}</h3>
              <ul className="flex flex-wrap gap-2">
                {[office.note.split(",")[0], office.locality, office.region, "Indonesia"].map((place) => (
                  <li key={place} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                    {place}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground">Datang ke kantor, atau kirim titik jemput lain lewat WhatsApp.</p>
              <div className="grid gap-2">
                <Button asChild className="h-10">
                  <a href={maps} target="_blank" rel="noopener noreferrer">
                    Arahkan ke lokasi
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="h-10"
                  onClick={async () => {
                    await navigator.clipboard.writeText(address);
                    setCopied(office.id);
                  }}
                >
                  {copied === office.id ? "Alamat tersalin" : "Salin alamat"}
                </Button>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

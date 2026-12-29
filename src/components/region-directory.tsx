"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type DirectoryRegion = {
  slug: string;
  path: string;
  h1: string;
  name: string;
  province: string;
};

const provinceOrder = [
  "Sumatera Barat",
  "Sumatera Utara",
  "Jambi",
  "Riau",
  "Sumatera Selatan",
  "Aceh",
  "Bengkulu",
  "Lampung",
  "Kepulauan Riau",
  "Kepulauan Bangka Belitung",
  "Sumatera",
];

export function RegionDirectory({
  items,
  serviceLabel,
}: {
  items: DirectoryRegion[];
  serviceLabel: string;
}) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const grouped = useMemo(() => {
    const map = new Map<string, DirectoryRegion[]>();
    for (const item of items) {
      map.set(item.province, [...(map.get(item.province) ?? []), item]);
    }
    return [...map.entries()]
      .sort((a, b) => {
        const ai = provinceOrder.indexOf(a[0]);
        const bi = provinceOrder.indexOf(b[0]);
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a[0].localeCompare(b[0], "id");
      })
      .map(([province, regions]) => ({
        province,
        regions: regions.sort((a, b) => {
          if (a.slug === "padang") return -1;
          if (b.slug === "padang") return 1;
          return a.name.localeCompare(b.name, "id");
        }),
      }));
  }, [items]);

  const visibleCount = items.filter((item) => `${item.name} ${item.h1} ${item.province}`.toLowerCase().includes(needle)).length;

  return (
    <div className="grid gap-8">
      <div className="sticky top-16 z-20 grid gap-3 rounded-xl border border-border bg-background/95 p-4 backdrop-blur md:top-[4.75rem] md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <label className="grid gap-1.5 text-sm font-medium">
          Cari daerah
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ketik kabupaten atau kota"
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </label>
        <p className="text-sm text-muted-foreground md:pb-3">{visibleCount} daerah tampil</p>
      </div>

      {visibleCount === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Tidak ada daerah yang cocok. Coba nama lain, atau chat admin untuk {serviceLabel.toLowerCase()}.
        </p>
      ) : null}

      {grouped.map((group) => {
        const shown = group.regions.filter((item) => `${item.name} ${item.h1} ${item.province}`.toLowerCase().includes(needle));
        return (
          <section key={group.province} hidden={shown.length === 0}>
            <div className="mb-4 flex items-end justify-between gap-3">
              <h3 className="text-2xl">{group.province}</h3>
              <p className="text-sm text-muted-foreground">{shown.length} daerah</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.regions.map((item) => {
                const visible = `${item.name} ${item.h1} ${item.province}`.toLowerCase().includes(needle);
                return (
                  <li key={item.slug} hidden={!visible} className="overflow-hidden rounded-xl border border-border bg-background">
                    <Link href={item.path} className="block p-4 transition hover:bg-card">
                      <small className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{serviceLabel}</small>
                      <strong className="mt-1 block">{item.h1}</strong>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

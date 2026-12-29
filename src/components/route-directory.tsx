"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type DirectoryRoute = {
  slug: string;
  path: string;
  origin: string;
  destination: string;
  h1: string;
  priceText: string;
};

function matches(route: DirectoryRoute, query: string, origin: string) {
  if (origin && route.origin !== origin) return false;
  if (!query) return true;
  const haystack =
    `${route.origin} ke ${route.destination} ${route.origin} ${route.destination} ${route.h1} ${route.priceText} ${route.slug.replace(/-/g, " ")}`.toLowerCase();
  return query.split(/\s+/).every((token) => haystack.includes(token));
}

export function RouteDirectory({ routes }: { routes: DirectoryRoute[] }) {
  const [query, setQuery] = useState("");
  const [origin, setOrigin] = useState("");
  const needle = query.trim().toLowerCase();

  const origins = useMemo(() => {
    const unique = [...new Set(routes.map((route) => route.origin))];
    return unique.sort((a, b) => {
      if (a === "Padang") return -1;
      if (b === "Padang") return 1;
      return a.localeCompare(b, "id");
    });
  }, [routes]);

  const grouped = useMemo(() => {
    const map = new Map<string, DirectoryRoute[]>();
    for (const route of routes) {
      map.set(route.origin, [...(map.get(route.origin) ?? []), route]);
    }
    return origins.map((name) => ({ origin: name, routes: map.get(name) ?? [] }));
  }, [origins, routes]);

  const visibleCount = routes.filter((route) => matches(route, needle, origin)).length;

  return (
    <div className="grid gap-8">
      <div className="sticky top-16 z-20 grid gap-3 rounded-xl border border-border bg-background/95 p-4 backdrop-blur md:top-[4.75rem] lg:grid-cols-[minmax(0,1fr)_12rem_12rem_auto] lg:items-end">
        <label className="grid gap-1.5 text-sm font-medium">
          Cari trayek
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Contoh: Medan ke Padang"
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Dari kota
          <select
            value={origin}
            onChange={(event) => setOrigin(event.target.value)}
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">Semua kota asal</option>
            {origins.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Loncat ke kota
          <select
            defaultValue=""
            onChange={(event) => {
              const id = event.target.value;
              if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="h-11 rounded-lg border border-input bg-card px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="">Pilih kota asal</option>
            {origins.map((name) => (
              <option key={name} value={`dari-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                Dari {name}
              </option>
            ))}
          </select>
        </label>
        <p className="text-sm text-muted-foreground lg:pb-3">{visibleCount} rute tampil</p>
      </div>

      {visibleCount === 0 ? (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Tidak ada trayek yang cocok. Coba nama kota lain, atau chat admin untuk rute yang belum tercatat.
        </p>
      ) : (
        <nav aria-label="Loncat ke kota asal" className="flex flex-wrap gap-2">
          {grouped
            .filter((group) => group.routes.some((route) => matches(route, needle, origin)))
            .filter((group) =>
              ["Padang", "Medan", "Palembang", "Jambi", "Sibolga", "Pekanbaru", "Bukittinggi", "Muara Tebo"].includes(group.origin),
            )
            .map((group) => (
              <a
                key={group.origin}
                href={`#dari-${group.origin.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:bg-card"
              >
                Dari {group.origin}
              </a>
            ))}
        </nav>
      )}

      {grouped.map((group) => {
        const shown = group.routes.filter((route) => matches(route, needle, origin));
        return (
          <section
            key={group.origin}
            id={`dari-${group.origin.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            className="scroll-mt-40"
            hidden={shown.length === 0}
          >
            <div className="mb-4 flex items-end justify-between gap-3">
              <h2 className="text-2xl md:text-3xl">Dari {group.origin}</h2>
              <p className="text-sm text-muted-foreground">{shown.length} trayek</p>
            </div>
            <ul className="divide-y divide-border border-y border-border">
              {group.routes.map((route) => {
                const visible = matches(route, needle, origin);
                return (
                  <li key={route.slug} hidden={!visible}>
                    <Link href={route.path} className="grid gap-1 py-4 transition hover:bg-card sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
                      <span>
                        <strong className="block text-base">{route.h1}</strong>
                        <span className="text-sm text-muted-foreground">
                          {route.origin} ke {route.destination}
                        </span>
                      </span>
                      <span className="text-sm font-semibold text-primary">{route.priceText}</span>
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

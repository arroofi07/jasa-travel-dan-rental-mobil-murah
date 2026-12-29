"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function RoutePicker({
  groups,
  tone = "default",
}: {
  groups: { origin: string; routes: { path: string; label: string }[] }[];
  tone?: "default" | "onDark";
}) {
  const router = useRouter();
  const onDark = tone === "onDark";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <label className={`grid min-w-0 flex-1 gap-1.5 text-sm font-medium ${onDark ? "text-white" : ""}`}>
        <span>Pilih rute travel</span>
        <select
          aria-label="Pilih rute travel"
          defaultValue=""
          className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          onChange={(event) => {
            if (event.target.value) router.push(event.target.value);
          }}
        >
          <option value="">Pilih rute travel</option>
          {groups.map((group) => (
            <optgroup key={group.origin} label={`Dari ${group.origin}`}>
              {group.routes.map((route) => (
                <option key={route.path} value={route.path}>
                  {route.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <Button asChild variant="outline" className={`h-11 ${onDark ? "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white" : ""}`}>
        <Link href="/rute-travel">Semua rute travel</Link>
      </Button>
    </div>
  );
}

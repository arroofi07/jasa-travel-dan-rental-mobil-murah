import Image from "next/image";
import Link from "next/link";
import type { TravelRoute } from "@/data/types";
import { flyerMedia, routeMedia } from "@/lib/media";

function priceLines(priceText: string) {
  if (priceText.endsWith(" per penumpang")) {
    return { amount: priceText.replace(" per penumpang", ""), unit: "per penumpang" };
  }
  return { amount: priceText, unit: null };
}

export function RouteCard({ route }: { route: TravelRoute }) {
  const media = routeMedia(route.origin, route.destination);
  const price = priceLines(route.priceText);

  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card">
      <Link href={route.path} className="block">
        <div className="bg-muted">
          <Image
            src={media.src}
            alt={media.alt}
            width={flyerMedia.width}
            height={flyerMedia.height}
            sizes="(max-width: 900px) 100vw, 380px"
            className="h-auto w-full object-contain"
          />
        </div>
        <div className="p-4">
          <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Travel</p>
          <h3 className="font-heading mt-1 text-xl leading-tight break-words md:text-2xl">
            {route.origin} ke {route.destination}
          </h3>
          <p className="mt-2 text-lg leading-tight">{price.amount}</p>
          {price.unit ? <p className="text-xs text-muted-foreground">{price.unit}</p> : null}
        </div>
      </Link>
    </article>
  );
}

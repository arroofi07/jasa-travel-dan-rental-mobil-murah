import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { flyerMedia } from "@/lib/media";

export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-background">
      <div className="wrap grid gap-8 py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:py-14">
        <div className="grid gap-5">
          {crumbs ? <Breadcrumbs items={crumbs} contained={false} /> : null}
          <div className="max-w-3xl">
            {eyebrow ? <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">{eyebrow}</p> : null}
            <h1 className="mt-3 text-[2rem] leading-[1.05] break-words md:text-5xl">{title}</h1>
            {description ? <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{description}</p> : null}
          </div>
          {children ? <div className="grid gap-4">{children}</div> : null}
        </div>
        <figure className="overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={image}
            alt={alt}
            width={flyerMedia.width}
            height={flyerMedia.height}
            priority
            sizes="(max-width: 1024px) 100vw, 520px"
            className="h-auto w-full object-contain"
          />
        </figure>
      </div>
    </section>
  );
}

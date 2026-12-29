import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getRoute, routes } from "@/data/catalog";

export const alt = "Travel CV Idola Tebo Wisata";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.slug }));
}

async function assetDataUrl(relativePath: string, mime: string) {
  const file = await readFile(join(process.cwd(), relativePath));
  return `data:${mime};base64,${file.toString("base64")}`;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = getRoute(slug);
  const title = route ? `${route.origin} ke ${route.destination}` : "Travel Sumatera";
  const price = route?.priceText ?? "Tarif dikonfirmasi admin";
  const background = await assetDataUrl("public/itw/og-route-bg.jpg", "image/jpeg");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: "white",
        }}
      >
        {/* ImageResponse only supports native img, not next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={background}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            width: "100%",
            height: "100%",
            padding: "72px 72px 80px",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: 32, marginTop: 18 }}>{price}</div>
          <div style={{ fontSize: 24, marginTop: 16, opacity: 0.92 }}>
            Door to door · WhatsApp 0813-7466-1216
          </div>
        </div>
      </div>
    ),
    size,
  );
}

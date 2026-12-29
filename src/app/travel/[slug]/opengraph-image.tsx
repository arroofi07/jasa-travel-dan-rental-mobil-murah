import { ImageResponse } from "next/og";
import { getRoute, routes } from "@/data/catalog";

export const alt = "Travel CV Idola Tebo Wisata";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = getRoute(slug);
  const title = route ? `${route.origin} ke ${route.destination}` : "Travel Sumatera";
  const price = route?.priceText ?? "Tarif dikonfirmasi admin";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "#14110e",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28 }}>CV Idola Tebo Wisata</div>
        <div style={{ fontSize: 64, fontWeight: 700, marginTop: 12 }}>{title}</div>
        <div style={{ fontSize: 36, marginTop: 16 }}>{price}</div>
      </div>
    ),
    size,
  );
}

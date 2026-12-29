import { ImageResponse } from "next/og";

export const alt = "CV Idola Tebo Wisata, travel Padang, Medan, Palembang, dan trayek Sumatera";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          fontSize: 56,
          fontWeight: 700,
        }}
      >
        <div style={{ fontSize: 28, opacity: 0.9 }}>CV Idola Tebo Wisata</div>
        <div style={{ marginTop: 16 }}>Travel Padang, Medan, Palembang</div>
        <div style={{ marginTop: 20, fontSize: 28 }}>WhatsApp 0813-7466-1216</div>
      </div>
    ),
    size,
  );
}

import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { MobileChrome } from "@/components/mobile-chrome";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeScript } from "@/components/theme-script";
import { WhatsappStrip } from "@/components/whatsapp-strip";
import { JsonLd } from "@/components/json-ld";
import { company, SITE_URL } from "@/data/company";
import { organizationGraph } from "@/lib/schema";
import { cn } from "@/lib/utils";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Travel Padang, Medan, Palembang, dan trayek Sumatera | Idola Tebo",
    template: "%s | Idola Tebo",
  },
  description: company.description,
  applicationName: company.name,
  authors: [{ name: company.name }],
  creator: company.name,
  publisher: company.name,
    keywords: [
    "travel Padang",
    "travel Padang ke Sibolga",
    "travel Padang ke Medan",
    "travel Medan ke Padang",
    "travel Padang ke Palembang",
    "travel Palembang ke Padang",
    "travel Padang ke Jambi",
    "rental mobil Padang",
    "sewa Hiace Padang",
    "ambulance Padang",
    "paket wisata Padang",
    "CV Idola Tebo Wisata",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/itw/logo.png" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
      { url: "/itw/logo.png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: company.locale,
    siteName: company.name,
    url: SITE_URL,
    images: [
      {
        url: "/itw/og.jpg",
        secureUrl: "/itw/og.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "CV Idola Tebo Wisata, travel Padang, Medan, Palembang, dan trayek Sumatera",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "/itw/og.jpg",
        alt: "CV Idola Tebo Wisata, travel Padang, Medan, Palembang, dan trayek Sumatera",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#1f4d38",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={cn("h-full antialiased", plusJakarta.variable, fraunces.variable)} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-full pb-24 md:pb-0" suppressHydrationWarning>
        <ThemeScript />
        <JsonLd data={organizationGraph()} />
        <SiteHeader />
        <WhatsappStrip />
        {children}
        <SiteFooter />
        <MobileChrome />
      </body>
    </html>
  );
}

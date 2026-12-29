import type { Metadata } from "next";
import { company, SITE_URL } from "@/data/company";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const defaultOgImage = "/itw/og.jpg";
const defaultOgAlt =
  "CV Idola Tebo Wisata, travel Padang, Medan, Palembang, dan trayek Sumatera";

export function pageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  type = "website",
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ? absoluteUrl(image) : undefined;
  const ogAlt = image === defaultOgImage ? defaultOgAlt : title;
  return {
    title,
    description,
    alternates: { canonical: url },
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
    openGraph: {
      type,
      locale: company.locale,
      url,
      siteName: company.name,
      title,
      description,
      ...(ogImage
        ? {
            images: [
              {
                url: ogImage,
                secureUrl: ogImage,
                type:
                  image.endsWith(".jpg") || image.endsWith(".jpeg")
                    ? "image/jpeg"
                    : "image/png",
                width: 1200,
                height: 630,
                alt: ogAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage ? { images: [{ url: ogImage, alt: ogAlt }] } : {}),
    },
  };
}

export function routeTitle(origin: string, destination: string, priceValue: number | null) {
  const price = priceValue ? ` Rp${priceValue.toLocaleString("id-ID")}` : "";
  return `Travel ${origin} ke ${destination}${price}`;
}

export function routeDescription(
  origin: string,
  destination: string,
  priceText: string,
  reverseOrigin?: string,
  reverseDestination?: string,
) {
  const reverse =
    reverseOrigin && reverseDestination
      ? ` Rute balik travel ${reverseOrigin} ke ${reverseDestination}.`
      : "";
  return `Travel ${origin} ke ${destination} ${priceText}. Antar jemput door to door bersama ${company.name}.${reverse} WhatsApp ${company.phoneDisplay}.`;
}

import { admins, company, offices, SITE_URL } from "@/data/company";
import { absoluteUrl } from "@/lib/seo";

export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: company.name,
        url: SITE_URL,
        description: company.description,
        inLanguage: company.language,
        publisher: { "@id": `${SITE_URL}/#usaha` },
      },
      {
        "@type": ["TravelAgency", "LocalBusiness"],
        "@id": `${SITE_URL}/#usaha`,
        name: company.name,
        url: SITE_URL,
        image: absoluteUrl("/itw/hero-travel-sumatera.webp"),
        logo: absoluteUrl("/itw/logo.png"),
        description: `${company.tagline}. ${company.description}`,
        telephone: admins.map((admin) =>
          admin.phone.startsWith("0") ? `+62${admin.phone.slice(1).replace(/-/g, "")}` : admin.phone,
        ),
        address: {
          "@type": "PostalAddress",
          streetAddress: offices[0].street,
          addressLocality: offices[0].locality,
          addressRegion: offices[0].region,
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: company.geo.latitude,
          longitude: company.geo.longitude,
        },
        openingHours: company.hours,
        areaServed: { "@type": "AdministrativeArea", name: "Sumatera" },
        priceRange: "Rp",
        sameAs: Object.values(company.social),
        hasMap: `https://www.google.com/maps/search/?api=1&query=${company.geo.latitude},${company.geo.longitude}`,
      },
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function serviceLd(input: {
  name: string;
  description: string;
  path: string;
  areaServed: string[];
  priceValue?: number | null;
  serviceType: string;
}) {
  return {
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: absoluteUrl(input.path),
    areaServed: input.areaServed,
    provider: {
      "@type": "TravelAgency",
      name: company.name,
      telephone: company.phoneE164,
      url: SITE_URL,
    },
    ...(input.priceValue
      ? {
          offers: {
            "@type": "Offer",
            price: String(input.priceValue),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: absoluteUrl(input.path),
          },
        }
      : {}),
  };
}

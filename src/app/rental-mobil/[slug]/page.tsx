import { ServiceSlugPage, serviceSlugMetadata, serviceStaticParams } from "@/lib/service-route";

export function generateStaticParams() {
  return serviceStaticParams("rental-mobil");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return serviceSlugMetadata("rental-mobil", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceSlugPage service="rental-mobil" slug={slug} />;
}

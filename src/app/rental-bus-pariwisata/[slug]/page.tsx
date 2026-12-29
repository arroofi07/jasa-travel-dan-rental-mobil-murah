import { ServiceSlugPage, serviceSlugMetadata, serviceStaticParams } from "@/lib/service-route";

export function generateStaticParams() {
  return serviceStaticParams("rental-bus-pariwisata");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return serviceSlugMetadata("rental-bus-pariwisata", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceSlugPage service="rental-bus-pariwisata" slug={slug} />;
}

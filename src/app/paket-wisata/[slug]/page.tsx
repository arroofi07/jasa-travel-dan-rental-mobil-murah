import { ServiceSlugPage, serviceSlugMetadata, serviceStaticParams } from "@/lib/service-route";

export function generateStaticParams() {
  return serviceStaticParams("paket-wisata");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return serviceSlugMetadata("paket-wisata", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceSlugPage service="paket-wisata" slug={slug} />;
}

import { ServiceSlugPage, serviceSlugMetadata, serviceStaticParams } from "@/lib/service-route";

export function generateStaticParams() {
  return serviceStaticParams("rental-hiace");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return serviceSlugMetadata("rental-hiace", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceSlugPage service="rental-hiace" slug={slug} />;
}

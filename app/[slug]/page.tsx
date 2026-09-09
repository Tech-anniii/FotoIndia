import type { Metadata } from "next";
import { defaultServices } from "@/lib/admin-store";
import ServicePageClient from "@/components/ServicePageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = defaultServices.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Photography Services | MG Entertainment",
      description:
        "Photography services by MG Entertainment in Vijayanagar, Bengaluru.",
    };
  }

  return {
    title: `${service.title} in Bengaluru`,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <ServicePageClient slug={slug} />;
}
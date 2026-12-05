import type { MetadataRoute } from "next";
import { portfolioProjects } from "@/data/portfolio";
import type { Service } from "@/lib/cms-types";
import { getServices } from "@/lib/supabase/services";
import { createClient } from "@/lib/supabase/server";
import { isValidServiceSlug } from "@/lib/service-slug";

const BASE_URL = "https://fotoindia.in";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let cmsServices: Service[];
  try {
    const client = await createClient();
    cmsServices = await getServices(client);
  } catch (error) {
    console.error("Unable to generate the sitemap from CMS services.", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    throw new Error(
      "Sitemap generation failed because CMS services are unavailable.",
    );
  }

  const invalidCount = cmsServices.filter(
    (service) => !isValidServiceSlug(service.slug),
  ).length;
  if (invalidCount > 0) {
    console.error("Omitting services with invalid slugs from the sitemap.", {
      count: invalidCount,
    });
  }

  const uniqueServiceSlugs = [
    ...new Set(
      cmsServices
        .map((service) => service.slug)
        .filter(isValidServiceSlug),
    ),
  ];

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/portfolio`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = uniqueServiceSlugs.map(
    (slug) => ({
      url: `${BASE_URL}/${slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  const portfolioPages: MetadataRoute.Sitemap = portfolioProjects.map(
    (project) => ({
      url: `${BASE_URL}/portfolio/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticPages, ...servicePages, ...portfolioPages];
}

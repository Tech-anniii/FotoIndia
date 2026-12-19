import type { MetadataRoute } from "next";
import type { Service } from "@/lib/cms-types";
import { getServices } from "@/lib/supabase/services";
import { getGallery } from "@/lib/supabase/gallery";
import { getCoupleAlbums } from "@/lib/supabase/albums";
import { getPublishedBlogPosts } from "@/lib/supabase/blog";
import { createClient } from "@/lib/supabase/server";
import { isValidServiceSlug } from "@/lib/service-slug";

const BASE_URL = "https://fotoindia.in";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let cmsServices: Service[];
  let galleryItems: Awaited<ReturnType<typeof getGallery>>;
  let albums: Awaited<ReturnType<typeof getCoupleAlbums>>;
  let blogPosts: Awaited<ReturnType<typeof getPublishedBlogPosts>>;

  try {
    const client = await createClient();
    [cmsServices, galleryItems, albums, blogPosts] = await Promise.all([
      getServices(client),
      getGallery(client),
      getCoupleAlbums(client, true),
      getPublishedBlogPosts(client),
    ]);
  } catch (error) {
    console.error("Unable to load CMS content for the sitemap.", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    throw new Error(
      "Sitemap generation failed because CMS content is unavailable.",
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
    ...[
      "/about",
      "/services",
      "/albums",
      "/films",
      "/blog",
      "/booking",
      "/terms-and-conditions",
    ].map((path) => ({
      url: `${BASE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const servicePages: MetadataRoute.Sitemap = uniqueServiceSlugs.map(
    (slug) => ({
      url: `${BASE_URL}/${slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  const portfolioPages: MetadataRoute.Sitemap = galleryItems.map(
    (item) => ({
      url: `${BASE_URL}/portfolio/${item.id}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const albumPages: MetadataRoute.Sitemap = albums.map((album) => ({
    url: `${BASE_URL}/albums/${album.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updated_at || post.published_at || undefined,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...albumPages,
    ...blogPages,
    ...portfolioPages,
  ];
}

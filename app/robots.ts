import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/admin/",
        "/admin/login",
        "/test-supabase",
        "/api/",
      ],
    },

    sitemap: "https://fotoindia.in/sitemap.xml",
    host: "https://fotoindia.in",
  };
}
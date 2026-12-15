
import type { NextConfig } from "next";
import { SUPABASE_PUBLIC_IMAGE_PATTERNS } from "./lib/public-service-image";

const configuredSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

if (!configuredSupabaseUrl) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_URL is required for image configuration."
  );
}

const supabaseUrl = new URL(configuredSupabaseUrl);

if (
  (supabaseUrl.protocol !== "https:" && supabaseUrl.protocol !== "http:") ||
  supabaseUrl.hostname.includes("*")
) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_URL must use an exact HTTP(S) hostname."
  );
}

const protocol: "https" | "http" =
  supabaseUrl.protocol === "https:" ? "https" : "http";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      ...SUPABASE_PUBLIC_IMAGE_PATTERNS.map((pathname) => ({
        protocol,
        hostname: supabaseUrl.hostname,
        port: supabaseUrl.port,
        pathname,
      })),

      // Public album images
      {
        protocol,
        hostname: supabaseUrl.hostname,
        port: supabaseUrl.port,
        pathname:
          "/storage/v1/object/public/mg-entertainment-media/albums/**",
      },
    ],
  },
};

export default nextConfig;

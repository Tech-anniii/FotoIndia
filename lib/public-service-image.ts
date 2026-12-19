
const SUPABASE_PUBLIC_IMAGE_PATHS = [
  "/storage/v1/object/public/mg-entertainment-media/services/",
  "/storage/v1/object/public/mg-entertainment-media/gallery/",
  "/storage/v1/object/public/mg-entertainment-media/about/",
  "/storage/v1/object/public/mg-entertainment-media/albums/",
  "/storage/v1/object/public/mg-entertainment-media/blog/",
  "/storage/v1/object/public/mg-entertainment-media/homepage-hero/",
];

export const SUPABASE_PUBLIC_IMAGE_PATTERNS =
  SUPABASE_PUBLIC_IMAGE_PATHS.map((path) => `${path}**`);

export function isOptimizablePublicImage(src: string): boolean {
  if (src.startsWith("/") && !src.startsWith("//")) {
    return true;
  }

  const configuredSupabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!configuredSupabaseUrl) {
    return false;
  }

  try {
    const imageUrl = new URL(src);
    const supabaseUrl = new URL(configuredSupabaseUrl);

    const isSupabaseStorageImage =
      imageUrl.protocol === supabaseUrl.protocol &&
      imageUrl.hostname === supabaseUrl.hostname &&
      imageUrl.port === supabaseUrl.port &&
      imageUrl.username === "" &&
      imageUrl.password === "" &&
      imageUrl.search === "" &&
      imageUrl.hash === "" &&
      SUPABASE_PUBLIC_IMAGE_PATHS.some((path) =>
        imageUrl.pathname.startsWith(path)
      );

    return isSupabaseStorageImage;
  } catch {
    return false;
  }
}

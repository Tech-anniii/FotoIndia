import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { getHomepageHeroSlides } from "@/lib/supabase/homepage-hero";

export const getPublicHomepageHeroSlides = cache(async () => {
  const client = await createClient();
  return getHomepageHeroSlides(client, true);
});

import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { getFeaturedGallery } from "@/lib/supabase/gallery";

// Request scoped memoization: the homepage carousel and featured photo share
// one small CMS query while edits remain visible on the next request.
export const getPublicFeaturedGallery = cache(async () => {
  const client = await createClient();
  return getFeaturedGallery(client);
});

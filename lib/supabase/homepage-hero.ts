import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  HomepageHeroSlide,
  HomepageHeroSlideInput,
  HomepageHeroSlideUpdate,
} from "@/lib/cms-types";

const TABLE = "homepage_hero_slides";
const COLUMNS =
  "id, image_url, image_path, alt, sort_order, is_published, created_at, updated_at";

function mapHomepageHeroSlide(row: Record<string, unknown>): HomepageHeroSlide {
  return {
    id: String(row.id),
    imageUrl: String(row.image_url),
    imagePath: String(row.image_path),
    alt: typeof row.alt === "string" ? row.alt : "",
    sortOrder: Number(row.sort_order),
    isPublished: row.is_published === true,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export async function getHomepageHeroSlides(
  client: SupabaseClient,
  publishedOnly = false,
): Promise<HomepageHeroSlide[]> {
  let query = client.from(TABLE).select(COLUMNS);

  if (publishedOnly) {
    query = query.eq("is_published", true);
  }

  const { data, error } = await query
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true })
    .order("id", { ascending: true });

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map(
    mapHomepageHeroSlide,
  );
}

export async function getHomepageHeroSlide(
  client: SupabaseClient,
  id: string,
): Promise<HomepageHeroSlide | null> {
  const { data, error } = await client
    .from(TABLE)
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data
    ? mapHomepageHeroSlide(data as Record<string, unknown>)
    : null;
}

export async function createHomepageHeroSlides(
  client: SupabaseClient,
  slides: HomepageHeroSlideInput[],
): Promise<HomepageHeroSlide[]> {
  const { data, error } = await client
    .from(TABLE)
    .insert(
      slides.map((slide) => ({
        image_url: slide.imageUrl,
        image_path: slide.imagePath,
        alt: slide.alt,
        sort_order: slide.sortOrder,
        is_published: slide.isPublished,
      })),
    )
    .select(COLUMNS);

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map(
    mapHomepageHeroSlide,
  );
}

export async function updateHomepageHeroSlide(
  client: SupabaseClient,
  id: string,
  input: HomepageHeroSlideUpdate,
): Promise<HomepageHeroSlide> {
  const { data, error } = await client
    .from(TABLE)
    .update({
      alt: input.alt,
      sort_order: input.sortOrder,
      is_published: input.isPublished,
    })
    .eq("id", id)
    .select(COLUMNS)
    .single();

  if (error) throw error;
  return mapHomepageHeroSlide(data as Record<string, unknown>);
}

export async function deleteHomepageHeroSlide(
  client: SupabaseClient,
  id: string,
): Promise<HomepageHeroSlide> {
  const { data, error } = await client
    .from(TABLE)
    .delete()
    .eq("id", id)
    .select(COLUMNS)
    .single();

  if (error) throw error;
  return mapHomepageHeroSlide(data as Record<string, unknown>);
}

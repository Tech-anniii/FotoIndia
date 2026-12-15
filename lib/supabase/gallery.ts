import type { SupabaseClient } from "@supabase/supabase-js";
import type { GalleryItem, GalleryItemInput } from "@/lib/cms-types";


const columns = "id, title, category, service_id, image, alt, featured";

function mapGalleryItem(row: Record<string, unknown>): GalleryItem {
  return {
    id: String(row.id),
    title: String(row.title),
    category: typeof row.category === "string" ? row.category : "Other",
    serviceId: String(row.service_id),
    image: typeof row.image === "string" ? row.image : "",
    alt: typeof row.alt === "string" ? row.alt : "",
    featured: row.featured === true,
  };
}

export async function getGallery(client: SupabaseClient): Promise<GalleryItem[]> {
  const { data, error } = await client
    .from("gallery")
    .select(columns)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return ((data ?? []) as Record<string, unknown>[]).map(mapGalleryItem);
}

export async function getFeaturedGallery(client: SupabaseClient): Promise<GalleryItem[]> {
  const { data, error } = await client
    .from("gallery")
    .select(columns)
    .eq("featured", true)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return ((data ?? []) as Record<string, unknown>[]).map(mapGalleryItem);
}

export async function getGalleryByService(
  client: SupabaseClient,
  serviceId: string
): Promise<GalleryItem[]> {
  const { data, error } = await client
    .from("gallery")
    .select(columns)
    .eq("service_id", serviceId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return ((data ?? []) as Record<string, unknown>[]).map(mapGalleryItem);
}

export async function createGalleryItem(
  client: SupabaseClient,
  input: GalleryItemInput
): Promise<GalleryItem> {
  const { data, error } = await client
    .from("gallery")
    .insert({
      title: input.title,
      category: input.category,
      service_id: input.serviceId,
      image: input.image,
      alt: input.alt,
      featured: input.featured,
    })
    .select(columns)
    .single();

  if (error) throw error;
  return mapGalleryItem(data as Record<string, unknown>);
}

export async function updateGalleryItem(
  client: SupabaseClient,
  id: string,
  input: GalleryItemInput
): Promise<GalleryItem> {
  const { data, error } = await client
    .from("gallery")
    .update({
      title: input.title,
      category: input.category,
      service_id: input.serviceId,
      image: input.image,
      alt: input.alt,
      featured: input.featured,
    })
    .eq("id", id)
    .select(columns)
    .single();

  if (error) throw error;
  return mapGalleryItem(data as Record<string, unknown>);
}

export async function deleteGalleryItem(
  client: SupabaseClient,
  id: string
): Promise<void> {
  const { error } = await client.from("gallery").delete().eq("id", id);
  if (error) throw error;
}

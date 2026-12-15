
import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  CoupleAlbum,
  CoupleAlbumImage,
  CoupleAlbumInput,
  CoupleAlbumImageInput,
} from "@/lib/cms-types";

const albumColumns = `
  id,
  couple_names,
  slug,
  description,
  cover_image,
  cover_image_path,
  cover_alt,
  wedding_date,
  location,
  is_published,
  sort_order,
  created_at,
  updated_at
`;

const imageColumns = `
  id,
  album_id,
  image_url,
  storage_path,
  alt,
  sort_order,
  created_at
`;

function mapAlbum(row: Record<string, unknown>): CoupleAlbum {
  return {
    id: String(row.id),
    coupleNames: String(row.couple_names),
    slug: String(row.slug),
    description: String(row.description ?? ""),
    coverImage: String(row.cover_image ?? ""),
    coverImagePath: String(row.cover_image_path ?? ""),
    coverAlt: String(row.cover_alt ?? ""),
    weddingDate:
      typeof row.wedding_date === "string" ? row.wedding_date : null,
    location: typeof row.location === "string" ? row.location : null,
    isPublished: row.is_published === true,
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapAlbumImage(row: Record<string, unknown>): CoupleAlbumImage {
  return {
    id: String(row.id),
    albumId: String(row.album_id),
    imageUrl: String(row.image_url),
    storagePath: String(row.storage_path),
    alt: String(row.alt ?? ""),
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: String(row.created_at),
  };
}

function validateAlbumInput(input: CoupleAlbumInput) {
  if (
    typeof input.coupleNames !== "string" ||
    input.coupleNames.trim().length < 2 ||
    input.coupleNames.trim().length > 150
  ) {
    throw new Error("Please enter valid couple names.");
  }

  if (
    typeof input.slug !== "string" ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug)
  ) {
    throw new Error("Album slug must contain lowercase letters, numbers and hyphens.");
  }

  if (!Number.isInteger(input.sortOrder) || input.sortOrder < 0) {
    throw new Error("Invalid album display order.");
  }
}

export async function getCoupleAlbums(
  client: SupabaseClient,
  publishedOnly = false,
): Promise<CoupleAlbum[]> {
  let query = client
    .from("couple_albums")
    .select(albumColumns)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (publishedOnly) {
    query = query.eq("is_published", true);
  }

  const { data, error } = await query;

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map(mapAlbum);
}

export async function getCoupleAlbumBySlug(
  client: SupabaseClient,
  slug: string,
  publishedOnly = true,
): Promise<CoupleAlbum | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return null;
  }

  let query = client
    .from("couple_albums")
    .select(albumColumns)
    .eq("slug", slug);

  if (publishedOnly) {
    query = query.eq("is_published", true);
  }

  const { data, error } = await query.maybeSingle();

  if (error) throw error;

  return data
    ? mapAlbum(data as Record<string, unknown>)
    : null;
}

export async function getCoupleAlbumImages(
  client: SupabaseClient,
  albumId: string,
): Promise<CoupleAlbumImage[]> {
  const { data, error } = await client
    .from("couple_album_images")
    .select(imageColumns)
    .eq("album_id", albumId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map(mapAlbumImage);
}

export async function createCoupleAlbum(
  client: SupabaseClient,
  input: CoupleAlbumInput,
): Promise<CoupleAlbum> {
  validateAlbumInput(input);

  const { data, error } = await client
    .from("couple_albums")
    .insert({
      couple_names: input.coupleNames.trim(),
      slug: input.slug,
      description: input.description?.trim() ?? "",
      cover_image: input.coverImage ?? "",
      cover_image_path: input.coverImagePath ?? "",
      cover_alt: input.coverAlt?.trim() ?? "",
      wedding_date: input.weddingDate || null,
      location: input.location?.trim() || null,
      is_published: input.isPublished,
      sort_order: input.sortOrder,
    })
    .select(albumColumns)
    .single();

  if (error) throw error;

  return mapAlbum(data as Record<string, unknown>);
}

export async function updateCoupleAlbum(
  client: SupabaseClient,
  id: string,
  input: CoupleAlbumInput,
): Promise<CoupleAlbum> {
  validateAlbumInput(input);

  const { data, error } = await client
    .from("couple_albums")
    .update({
      couple_names: input.coupleNames.trim(),
      slug: input.slug,
      description: input.description?.trim() ?? "",
      cover_image: input.coverImage ?? "",
      cover_image_path: input.coverImagePath ?? "",
      cover_alt: input.coverAlt?.trim() ?? "",
      wedding_date: input.weddingDate || null,
      location: input.location?.trim() || null,
      is_published: input.isPublished,
      sort_order: input.sortOrder,
    })
    .eq("id", id)
    .select(albumColumns)
    .single();

  if (error) throw error;

  return mapAlbum(data as Record<string, unknown>);
}

export async function deleteCoupleAlbum(
  client: SupabaseClient,
  id: string,
): Promise<void> {
  const { error } = await client
    .from("couple_albums")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function addCoupleAlbumImages(
  client: SupabaseClient,
  images: CoupleAlbumImageInput[],
): Promise<CoupleAlbumImage[]> {
  if (images.length === 0) return [];

  if (images.length > 50) {
    throw new Error("You can upload a maximum of 50 photos at a time.");
  }

  for (const image of images) {
    if (!image.albumId || !image.imageUrl || !image.storagePath) {
      throw new Error("Album photo information is incomplete.");
    }

    if (!Number.isInteger(image.sortOrder) || image.sortOrder < 0) {
      throw new Error("Invalid photo display order.");
    }
  }

  const { data, error } = await client
    .from("couple_album_images")
    .insert(
      images.map((image) => ({
        album_id: image.albumId,
        image_url: image.imageUrl,
        storage_path: image.storagePath,
        alt: image.alt?.trim() ?? "",
        sort_order: image.sortOrder,
      })),
    )
    .select(imageColumns);

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map(mapAlbumImage);
}

export async function updateCoupleAlbumImageOrder(
  client: SupabaseClient,
  imageId: string,
  sortOrder: number,
): Promise<void> {
  if (!Number.isInteger(sortOrder) || sortOrder < 0) {
    throw new Error("Invalid photo display order.");
  }

  const { error } = await client
    .from("couple_album_images")
    .update({ sort_order: sortOrder })
    .eq("id", imageId);

  if (error) throw error;
}

export async function deleteCoupleAlbumImage(
  client: SupabaseClient,
  imageId: string,
): Promise<void> {
  const { error } = await client
    .from("couple_album_images")
    .delete()
    .eq("id", imageId);

  if (error) throw error;
}

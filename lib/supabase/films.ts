
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Film, FilmInput } from "@/lib/cms-types";

const columns = `
  id,
  title,
  description,
  youtube_url,
  youtube_video_id,
  thumbnail_url,
  is_published,
  is_featured,
  sort_order,
  created_at,
  updated_at
`;

function mapFilm(row: Record<string, unknown>): Film {
  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description ?? ""),
    youtubeUrl: String(row.youtube_url),
    youtubeVideoId: String(row.youtube_video_id),
    thumbnailUrl: String(row.thumbnail_url ?? ""),
    isPublished: row.is_published === true,
    isFeatured: row.is_featured === true,
    sortOrder: Number(row.sort_order ?? 0),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function validateFilmInput(input: FilmInput) {
  if (
    typeof input.title !== "string" ||
    input.title.trim().length < 2 ||
    input.title.trim().length > 150
  ) {
    throw new Error("Please enter a valid film title.");
  }

  if (
    typeof input.youtubeVideoId !== "string" ||
    !/^[A-Za-z0-9_-]{11}$/.test(input.youtubeVideoId)
  ) {
    throw new Error("Invalid YouTube video ID.");
  }

  if (!Number.isInteger(input.sortOrder) || input.sortOrder < 0) {
    throw new Error("Invalid film display order.");
  }

  if (typeof input.youtubeUrl !== "string") {
    throw new Error("Please enter a valid YouTube URL.");
  }

  let url: URL;

  try {
    url = new URL(input.youtubeUrl.trim());
  } catch {
    throw new Error("Please enter a valid YouTube URL.");
  }

  if (url.protocol !== "https:" || url.port !== "") {
    throw new Error("Please enter a valid HTTPS YouTube URL.");
  }

  const host = url.hostname.toLowerCase();
  let extractedVideoId = "";

  if (host === "youtu.be" || host === "www.youtu.be") {
    extractedVideoId = url.pathname.split("/").filter(Boolean)[0] ?? "";
  } else if (
    host === "youtube.com" ||
    host === "www.youtube.com" ||
    host === "m.youtube.com"
  ) {
    if (url.pathname === "/watch") {
      extractedVideoId = url.searchParams.get("v") ?? "";
    } else {
      const match = url.pathname.match(/^\/(embed|shorts|live)\/([^/]+)\/?$/);
      extractedVideoId = match?.[2] ?? "";
    }
  } else if (
    host === "youtube-nocookie.com" ||
    host === "www.youtube-nocookie.com"
  ) {
    const match = url.pathname.match(/^\/embed\/([^/]+)\/?$/);
    extractedVideoId = match?.[1] ?? "";
  } else {
    throw new Error("Please enter a valid YouTube URL.");
  }

  if (!/^[A-Za-z0-9_-]{11}$/.test(extractedVideoId)) {
    throw new Error("Unable to extract a valid YouTube video ID.");
  }

  if (extractedVideoId !== input.youtubeVideoId) {
    throw new Error("YouTube video ID does not match the provided URL.");
  }
}

export async function getFilms(
  client: SupabaseClient,
  publishedOnly = false,
): Promise<Film[]> {
  let query = client
    .from("films")
    .select(columns)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (publishedOnly) {
    query = query.eq("is_published", true);
  }

  const { data, error } = await query;

  if (error) throw error;

  return ((data ?? []) as Record<string, unknown>[]).map(mapFilm);
}

export async function getFeaturedFilm(
  client: SupabaseClient,
): Promise<Film | null> {
  const { data, error } = await client
    .from("films")
    .select(columns)
    .eq("is_published", true)
    .eq("is_featured", true)
    .maybeSingle();

  if (error) throw error;

  return data ? mapFilm(data as Record<string, unknown>) : null;
}


export async function getFeaturedServiceHeroFilm(
  client: SupabaseClient,
): Promise<Film | null> {
  const { data, error } = await client
    .from("films")
    .select(columns)
    .eq("is_published", true)
    .eq("is_featured_service_hero", true)
    .maybeSingle();

  if (error) throw error;

  return data ? mapFilm(data as Record<string, unknown>) : null;
}

export async function setFeaturedServiceHeroFilm(
  client: SupabaseClient,
  filmId: string,
): Promise<void> {
  if (!filmId) {
    throw new Error("Please select a film.");
  }

  const { error } = await client.rpc(
    "set_featured_service_hero_film",
    {
      p_film_id: filmId,
    },
  );

  if (error) throw error;
}


export async function setFeaturedFilm(
  client: SupabaseClient,
  filmId: string,
): Promise<void> {
  if (!filmId) {
    throw new Error("Please select a film.");
  }

  const { error } = await client.rpc("set_featured_film", {
    p_film_id: filmId,
  });

  if (error) throw error;
}

export async function createFilm(
  client: SupabaseClient,
  input: FilmInput,
): Promise<Film> {
  validateFilmInput(input);

  const { data, error } = await client
    .from("films")
    .insert({
      title: input.title.trim(),
      description: input.description?.trim() ?? "",
      youtube_url: input.youtubeUrl,
      youtube_video_id: input.youtubeVideoId,
      thumbnail_url: input.thumbnailUrl ?? "",
      is_published: input.isPublished,
      sort_order: input.sortOrder,
    })
    .select(columns)
    .single();

  if (error) throw error;

  return mapFilm(data as Record<string, unknown>);
}

export async function updateFilm(
  client: SupabaseClient,
  id: string,
  input: FilmInput,
): Promise<Film> {
  validateFilmInput(input);

  const { data, error } = await client
    .from("films")
    .update({
      title: input.title.trim(),
      description: input.description?.trim() ?? "",
      youtube_url: input.youtubeUrl,
      youtube_video_id: input.youtubeVideoId,
      thumbnail_url: input.thumbnailUrl ?? "",
      is_published: input.isPublished,
      is_featured: input.isPublished ? undefined : false,
      sort_order: input.sortOrder,
      is_featured_service_hero: input.isPublished ? undefined : false,
    })
    .eq("id", id)
    .select(columns)
    .single();

  if (error) throw error;

  return mapFilm(data as Record<string, unknown>);
}

export async function deleteFilm(
  client: SupabaseClient,
  id: string,
): Promise<void> {
  const { error } = await client.from("films").delete().eq("id", id);

  if (error) throw error;
}

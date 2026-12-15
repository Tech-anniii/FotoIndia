import type { SupabaseClient } from "@supabase/supabase-js";

export const ABOUT_PAGE_MEDIA_KEYS = [
  "intro",
  "hero_1",
  "hero_2",
  "hero_3",
  "hero_4",
  "hero_5",
  "team_image",
] as const;

export type AboutPageMediaKey =
  (typeof ABOUT_PAGE_MEDIA_KEYS)[number];

export type AboutPageMedia = {
  imageUrl: string;
  altText: string;
};

type AboutPageMediaRow = {
  setting_key: AboutPageMediaKey;
  image_url: string;
  alt_text: string;
};

function createEmptyMedia(): Record<
  AboutPageMediaKey,
  AboutPageMedia
> {
  return {
    intro: { imageUrl: "", altText: "" },
    hero_1: { imageUrl: "", altText: "" },
    hero_2: { imageUrl: "", altText: "" },
    hero_3: { imageUrl: "", altText: "" },
    hero_4: { imageUrl: "", altText: "" },
    hero_5: { imageUrl: "", altText: "" },
    team_image: { imageUrl: "", altText: "" },
  };
}

export async function getAboutPageMedia(
  client: SupabaseClient,
): Promise<Record<AboutPageMediaKey, AboutPageMedia>> {
  const { data, error } = await client
    .from("about_page_media")
    .select("setting_key, image_url, alt_text");

  if (error) {
    throw new Error(
      `Failed to fetch About page media: ${error.message}`,
    );
  }

  const media = createEmptyMedia();

  for (const row of (data ?? []) as AboutPageMediaRow[]) {
    media[row.setting_key] = {
      imageUrl: row.image_url ?? "",
      altText: row.alt_text ?? "",
    };
  }

  return media;
}

export async function upsertAboutPageMedia(
  client: SupabaseClient,
  key: AboutPageMediaKey,
  input: AboutPageMedia,
): Promise<void> {
  const { error } = await client
    .from("about_page_media")
    .upsert(
      {
        setting_key: key,
        image_url: input.imageUrl,
        alt_text: input.altText,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "setting_key" },
    );

  if (error) {
    throw new Error(
      `Failed to save About page media: ${error.message}`,
    );
  }
}
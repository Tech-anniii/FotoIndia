import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseUrl } from "@/lib/supabase/config";

const BUCKET = "mg-entertainment-media";
const PUBLIC_PATH = `/storage/v1/object/public/${BUCKET}/`;

export type OrphanedStorageImage = {
  path: string;
  name: string;
  folder: "services" | "gallery";
  url: string;
  createdAt: string;
  size: number | null;
  contentType: string | null;
};

export function getStoragePath(imageUrl: string): string | null {
  if (!imageUrl || imageUrl.trim() !== imageUrl) return null;

  try {
    const url = new URL(imageUrl);
    const expectedOrigin = new URL(getSupabaseUrl());

    if (
      url.origin !== expectedOrigin.origin ||
      url.hostname !== expectedOrigin.hostname ||
      url.protocol !== expectedOrigin.protocol ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      return null;
    }

    const schemeEnd = imageUrl.indexOf("://");
    const pathStart = imageUrl.indexOf("/", schemeEnd + 3);
    const rawPath =
      pathStart === -1
        ? "/"
        : imageUrl.slice(pathStart).split(/[?#]/, 1)[0];

    if (/%(?:2f|5c)/i.test(rawPath)) return null;

    const path = decodeURIComponent(rawPath);

    if (
      path.includes("\\") ||
      path.includes("%") ||
      path.split("/").some((part) => part === "." || part === "..") ||
      !path.startsWith(PUBLIC_PATH)
    ) {
      return null;
    }

    const objectPath = path.slice(PUBLIC_PATH.length);
    if (!/^(services|gallery)\/[^/]+$/.test(objectPath)) return null;

    return objectPath;
  } catch {
    return null;
  }
}

export async function deleteStorageImages(
  client: SupabaseClient,
  imageUrls: string[],
): Promise<void> {
  const paths = [
    ...new Set(
      imageUrls
        .map(getStoragePath)
        .filter((path): path is string => path !== null),
    ),
  ];

  if (!paths.length) return;

  const { error } = await client.storage.from(BUCKET).remove(paths);

  if (error) {
    throw new Error(
      `Database updated, but image cleanup failed: ${error.message}`,
    );
  }
}

/**
 * Finds and deletes old Storage images that aren't referenced
 * by any Service or Gallery database record.
 *
 * Default grace period: 24 hours.
 */

/**
 * Finds old Storage images that aren't referenced by any
 * Service or Gallery database record.
 *
 * This function only scans. It does NOT delete anything.
 */
export async function findOrphanedStorageImages(
  client: SupabaseClient,
  referencedImageUrls: string[],
  gracePeriodHours = 24,
): Promise<OrphanedStorageImage[]> {
  const referencedPaths = new Set(
    referencedImageUrls
      .map(getStoragePath)
      .filter((path): path is string => path !== null),
  );

  const cutoffTime = Date.now() - gracePeriodHours * 60 * 60 * 1000;

  const orphanedImages: OrphanedStorageImage[] = [];
  const folders = ["services", "gallery"] as const;

  for (const folder of folders) {
    let offset = 0;
    const limit = 100;

    while (true) {
      const { data, error } = await client.storage.from(BUCKET).list(folder, {
        limit,
        offset,
        sortBy: {
          column: "created_at",
          order: "asc",
        },
      });

      if (error) {
        throw new Error(`Unable to scan ${folder} images: ${error.message}`);
      }

      const files = data ?? [];

      for (const file of files) {
        if (!file.id || !file.created_at) continue;

        const filePath = `${folder}/${file.name}`;
        const createdAt = new Date(file.created_at).getTime();

        if (!Number.isFinite(createdAt) || createdAt > cutoffTime) {
          continue;
        }

        if (referencedPaths.has(filePath)) continue;

        const { data: publicUrlData } = client.storage
          .from(BUCKET)
          .getPublicUrl(filePath);

        orphanedImages.push({
          path: filePath,
          name: file.name,
          folder,
          url: publicUrlData.publicUrl,
          createdAt: file.created_at,
          size:
            typeof file.metadata?.size === "number" ? file.metadata.size : null,
          contentType:
            typeof file.metadata?.mimetype === "string"
              ? file.metadata.mimetype
              : null,
        });
      }

      if (files.length < limit) break;

      offset += limit;
    }
  }

  return orphanedImages;
}

/**
 * Deletes only valid paths returned from the orphan scan.
 */

export async function deleteOrphanedStorageImages(
  client: SupabaseClient,
  paths: string[],
): Promise<number> {
  const safePaths = [
    ...new Set(
      paths.filter(
        (path) =>
          /^(services|gallery)\/[^/]+$/.test(path) &&
          !path.includes(".."),
      ),
    ),
  ];

  if (safePaths.length === 0) {
    return 0;
  }

  const { data, error } = await client.storage
    .from(BUCKET)
    .remove(safePaths);

  if (error) {
    throw error;
  }

  return data?.length ?? 0;
}


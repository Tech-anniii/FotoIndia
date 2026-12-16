"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  createHomepageHeroSlidesAction,
  deleteHomepageHeroSlideAction,
  updateHomepageHeroSlideAction,
} from "@/app/admin/actions";
import type {
  HomepageHeroSlide,
  HomepageHeroSlideInput,
} from "@/lib/cms-types";
import { createClient } from "@/lib/supabase/client";
import { getHomepageHeroSlides } from "@/lib/supabase/homepage-hero";

const BUCKET = "mg-entertainment-media";
const IMAGE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

type PendingImage = {
  file: File;
  preview: string;
  alt: string;
};

function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

function sortSlides(slides: HomepageHeroSlide[]): HomepageHeroSlide[] {
  return [...slides].sort(
    (first, second) =>
      first.sortOrder - second.sortOrder ||
      first.createdAt.localeCompare(second.createdAt) ||
      first.id.localeCompare(second.id),
  );
}

export default function HomepageHeroManager() {
  const [client] = useState(() => createClient());
  const [slides, setSlides] = useState<HomepageHeroSlide[]>([]);
  const [pendingImages, setPendingImages] = useState<PendingImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [savingSlideId, setSavingSlideId] = useState<string | null>(null);
  const [deletingSlideId, setDeletingSlideId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const pendingImagesRef = useRef<PendingImage[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    pendingImagesRef.current = pendingImages;
  }, [pendingImages]);

  useEffect(() => {
    return () => {
      pendingImagesRef.current.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });
    };
  }, []);

  const loadSlides = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setSlides(await getHomepageHeroSlides(client));
    } catch (loadError) {
      setError(
        getErrorMessage(
          loadError,
          "Unable to load homepage hero slides. Please refresh.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }, [client]);

  useEffect(() => {
    void loadSlides();
  }, [loadSlides]);

  function handleFileSelection(event: ChangeEvent<HTMLInputElement>) {
    setError("");
    setMessage("");

    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (files.length === 0) return;

    const validFiles = files.filter((file) => IMAGE_EXTENSIONS[file.type]);
    const invalidCount = files.length - validFiles.length;

    if (validFiles.length > 0) {
      setPendingImages((current) => [
        ...current,
        ...validFiles.map((file) => ({
          file,
          preview: URL.createObjectURL(file),
          alt: "",
        })),
      ]);
    }

    if (invalidCount > 0) {
      setError(
        `${invalidCount} file(s) have an unsupported format. Use JPEG, PNG, WebP or AVIF.`,
      );
    }
  }

  function removePendingImage(index: number) {
    setPendingImages((current) => {
      const image = current[index];
      if (image) URL.revokeObjectURL(image.preview);
      return current.filter((_, imageIndex) => imageIndex !== index);
    });
  }

  async function cleanupUnreferencedUploads(
    paths: string[],
    databaseAttempted: boolean,
  ): Promise<string> {
    let pathsToRemove = paths;
    let warning = "";

    if (databaseAttempted) {
      const { data, error: lookupError } = await client
        .from("homepage_hero_slides")
        .select("image_path")
        .in("image_path", paths);

      if (lookupError) {
        console.error("Unable to verify staged homepage hero images.", {
          errorName: lookupError.name,
        });
        return "Uploaded images were retained because their database references could not be verified.";
      }

      const referencedPaths = new Set(
        (data ?? [])
          .map((row) => row.image_path)
          .filter((path): path is string => typeof path === "string"),
      );
      pathsToRemove = paths.filter((path) => !referencedPaths.has(path));

      if (referencedPaths.size > 0) {
        try {
          setSlides(await getHomepageHeroSlides(client));
          warning =
            "Some slides may have been saved; refresh the list before retrying.";
        } catch (refreshError) {
          console.error("Unable to refresh homepage hero slides.", {
            errorName:
              refreshError instanceof Error
                ? refreshError.name
                : "UnknownError",
          });
          warning =
            "Some slides may have been saved, but the list could not be refreshed.";
        }
      }
    }

    if (pathsToRemove.length === 0) return warning;

    const { error: cleanupError } = await client.storage
      .from(BUCKET)
      .remove(pathsToRemove);

    if (cleanupError) {
      console.error("Staged homepage hero image cleanup failed.", {
        errorName: cleanupError.name,
      });
      return [
        warning,
        `Uploaded file cleanup failed: ${cleanupError.message}`,
      ]
        .filter(Boolean)
        .join(" ");
    }

    return warning;
  }

  async function handleUpload() {
    if (pendingImages.length === 0 || uploading) return;

    setUploading(true);
    setError("");
    setMessage("");

    const uploadedPaths: string[] = [];
    const inputs: HomepageHeroSlideInput[] = [];
    let databaseAttempted = false;
    const firstSortOrder =
      Math.max(-1, ...slides.map((slide) => slide.sortOrder)) + 1;

    try {
      for (let index = 0; index < pendingImages.length; index += 1) {
        const image = pendingImages[index];
        const extension = IMAGE_EXTENSIONS[image.file.type];
        const imagePath = `homepage-hero/${crypto.randomUUID()}.${extension}`;
        const { error: uploadError } = await client.storage
          .from(BUCKET)
          .upload(imagePath, image.file, {
            cacheControl: "31536000",
            contentType: image.file.type,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        uploadedPaths.push(imagePath);
        const { data } = client.storage.from(BUCKET).getPublicUrl(imagePath);

        inputs.push({
          imageUrl: data.publicUrl,
          imagePath,
          alt: image.alt.trim(),
          sortOrder: firstSortOrder + index,
          isPublished: false,
        });
      }

      databaseAttempted = true;
      const createdSlides = await createHomepageHeroSlidesAction(inputs);

      setSlides((current) => sortSlides([...current, ...createdSlides]));
      pendingImages.forEach((image) => URL.revokeObjectURL(image.preview));
      setPendingImages([]);
      setMessage(
        `${createdSlides.length} homepage hero slide(s) uploaded as drafts.`,
      );
    } catch (uploadError) {
      let cleanupWarning = "";

      if (uploadedPaths.length > 0) {
        try {
          cleanupWarning = await cleanupUnreferencedUploads(
            uploadedPaths,
            databaseAttempted,
          );
        } catch (cleanupError) {
          console.error("Unable to clean staged homepage hero images.", {
            errorName:
              cleanupError instanceof Error
                ? cleanupError.name
                : "UnknownError",
          });
          cleanupWarning =
            "Uploaded file cleanup could not be completed; review Storage for unused homepage-hero images.";
        }
      }

      setError(
        [
          getErrorMessage(uploadError, "Homepage hero upload failed."),
          cleanupWarning,
        ]
          .filter(Boolean)
          .join(" "),
      );
    } finally {
      setUploading(false);
    }
  }

  function updateLocalSlide(id: string, changes: Partial<HomepageHeroSlide>) {
    setSlides((current) =>
      sortSlides(
        current.map((slide) =>
          slide.id === id ? { ...slide, ...changes } : slide,
        ),
      ),
    );
    setError("");
    setMessage("");
  }

  async function saveSlide(slide: HomepageHeroSlide) {
    setSavingSlideId(slide.id);
    setError("");
    setMessage("");

    try {
      const updatedSlide = await updateHomepageHeroSlideAction(slide.id, {
        alt: slide.alt.trim(),
        sortOrder: slide.sortOrder,
        isPublished: slide.isPublished,
      });
      setSlides((current) =>
        sortSlides(
          current.map((currentSlide) =>
            currentSlide.id === slide.id ? updatedSlide : currentSlide,
          ),
        ),
      );
      setMessage("Homepage hero slide updated successfully.");
    } catch (saveError) {
      setError(
        getErrorMessage(saveError, "Unable to update this homepage hero slide."),
      );
    } finally {
      setSavingSlideId(null);
    }
  }

  async function togglePublished(slide: HomepageHeroSlide) {
    setSavingSlideId(slide.id);
    setError("");
    setMessage("");

    try {
      const updatedSlide = await updateHomepageHeroSlideAction(slide.id, {
        alt: slide.alt.trim(),
        sortOrder: slide.sortOrder,
        isPublished: !slide.isPublished,
      });
      setSlides((current) =>
        sortSlides(
          current.map((currentSlide) =>
            currentSlide.id === slide.id ? updatedSlide : currentSlide,
          ),
        ),
      );
      setMessage(
        updatedSlide.isPublished ? "Slide published." : "Slide hidden.",
      );
    } catch (updateError) {
      setError(
        getErrorMessage(
          updateError,
          "Unable to change this slide's publication status.",
        ),
      );
    } finally {
      setSavingSlideId(null);
    }
  }

  async function deleteSlide(slide: HomepageHeroSlide) {
    if (
      !window.confirm(
        "Delete this homepage hero slide and remove its image from storage?",
      )
    ) {
      return;
    }

    setDeletingSlideId(slide.id);
    setError("");
    setMessage("");

    try {
      const result = await deleteHomepageHeroSlideAction(slide.id);
      setSlides((current) =>
        current.filter((currentSlide) => currentSlide.id !== slide.id),
      );

      if (result.storageRemoved) {
        setMessage("Homepage hero slide deleted successfully.");
      } else {
        setError(
          `Slide deleted, but its storage image could not be removed. ${result.warning ?? "Review the unused images preview."}`,
        );
      }
    } catch (deleteError) {
      setError(
        getErrorMessage(
          deleteError,
          "Unable to delete this homepage hero slide.",
        ),
      );
    } finally {
      setDeletingSlideId(null);
    }
  }

  return (
    <section>
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-black/60">
          Content Management
        </p>
        <h2 className="mt-3 text-4xl font-serif sm:text-5xl">
          Homepage Hero Carousel
        </h2>
        <p className="mt-4 max-w-2xl text-black/60">
          Upload and manage homepage hero photographs independently from the
          Gallery. New images start as drafts and are published individually.
        </p>
      </div>

      {(error || message) && (
        <div
          role={error ? "alert" : "status"}
          className={`mt-6 rounded-xl border p-4 text-sm ${
            error
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-green-200 bg-green-50 text-green-800"
          }`}
        >
          {error || message}
        </div>
      )}

      <div className="mt-8 rounded-3xl border border-black/10 bg-white p-5 sm:p-8">
        <h3 className="text-xl font-semibold">Upload hero images</h3>
        <p className="mt-2 text-sm text-black/60">
          JPEG, PNG, WebP or AVIF. Original image files are uploaded without
          compression or resizing.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          onChange={handleFileSelection}
          disabled={uploading}
          className="mt-4 block w-full rounded-lg border border-[var(--control-border)] bg-white px-3 py-2 text-sm"
        />

        {pendingImages.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pendingImages.map((image, index) => (
              <div
                key={`${image.preview}-${index}`}
                className="rounded-xl border border-black/10 p-3"
              >
                <div className="relative h-48 bg-[#f1e9e1]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Local blob previews preserve the original file ratio. */}
                  <img
                    src={image.preview}
                    alt={image.alt || image.file.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-2 break-all text-xs text-black/60">
                  {image.file.name}
                </p>
                <label
                  htmlFor={`pending-hero-alt-${index}`}
                  className="mt-3 block text-sm font-medium"
                >
                  Image alt text
                </label>
                <input
                  id={`pending-hero-alt-${index}`}
                  value={image.alt}
                  maxLength={500}
                  onChange={(event) =>
                    setPendingImages((current) =>
                      current.map((pendingImage, pendingIndex) =>
                        pendingIndex === index
                          ? { ...pendingImage, alt: event.target.value }
                          : pendingImage,
                      ),
                    )
                  }
                  className="mt-1 min-h-11 w-full rounded-lg border border-[var(--control-border)] px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => removePendingImage(index)}
                  disabled={uploading}
                  className="mt-3 min-h-10 rounded-full border border-red-300 px-4 text-sm text-red-700 disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {pendingImages.length > 0 && (
          <button
            type="button"
            onClick={() => void handleUpload()}
            disabled={uploading}
            className="mt-5 min-h-11 rounded-full bg-black px-5 py-3 text-sm text-white disabled:cursor-wait disabled:opacity-60"
          >
            {uploading
              ? `Uploading ${pendingImages.length} image(s)...`
              : `Upload ${pendingImages.length} image(s)`}
          </button>
        )}
      </div>

      <div className="mt-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-2xl font-serif">Carousel slides</h3>
            <p className="mt-1 text-sm text-black/60">
              {slides.filter((slide) => slide.isPublished).length} published ·{" "}
              {slides.filter((slide) => !slide.isPublished).length} drafts
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadSlides()}
            disabled={loading}
            className="min-h-10 rounded-full border border-[var(--control-border)] bg-white px-4 text-sm disabled:opacity-50"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p role="status" className="rounded-2xl bg-white p-6 text-sm text-black/60">
            Loading homepage hero slides...
          </p>
        ) : slides.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-black/15 bg-white p-8 text-center text-sm text-black/60">
            No hero slides yet. Upload images above to get started.
          </p>
        ) : (
          <div className="grid gap-5">
            {sortSlides(slides).map((slide) => {
              const busy =
                savingSlideId === slide.id || deletingSlideId === slide.id;

              return (
                <article
                  key={slide.id}
                  className="grid gap-5 rounded-2xl border border-black/10 bg-white p-4 sm:p-5 lg:grid-cols-[minmax(220px,0.8fr)_1.2fr]"
                >
                  <div className="relative h-56 overflow-hidden rounded-xl bg-[#f1e9e1]">
                    {/* eslint-disable-next-line @next/next/no-img-element -- The preview uses the stored original image URL. */}
                    <img
                      src={slide.imageUrl}
                      alt={slide.alt || "Homepage hero slide preview"}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="grid content-start gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="break-all text-xs text-black/55">
                        {slide.imagePath}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          slide.isPublished
                            ? "bg-green-100 text-green-800"
                            : "bg-neutral-100 text-neutral-700"
                        }`}
                      >
                        {slide.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_140px]">
                      <div>
                        <label
                          htmlFor={`hero-alt-${slide.id}`}
                          className="block text-sm font-medium"
                        >
                          Image alt text
                        </label>
                        <input
                          id={`hero-alt-${slide.id}`}
                          value={slide.alt}
                          maxLength={500}
                          onChange={(event) =>
                            updateLocalSlide(slide.id, {
                              alt: event.target.value,
                            })
                          }
                          className="mt-1 min-h-11 w-full rounded-lg border border-[var(--control-border)] px-3 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`hero-order-${slide.id}`}
                          className="block text-sm font-medium"
                        >
                          Display order
                        </label>
                        <input
                          id={`hero-order-${slide.id}`}
                          type="number"
                          min={0}
                          step={1}
                          value={slide.sortOrder}
                          onChange={(event) =>
                            updateLocalSlide(slide.id, {
                              sortOrder: Number(event.target.value),
                            })
                          }
                          className="mt-1 min-h-11 w-full rounded-lg border border-[var(--control-border)] px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void saveSlide(slide)}
                        disabled={busy || uploading}
                        className="min-h-10 rounded-full bg-black px-4 text-sm text-white disabled:opacity-50"
                      >
                        {savingSlideId === slide.id
                          ? "Saving..."
                          : "Save changes"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void togglePublished(slide)}
                        disabled={busy || uploading}
                        className="min-h-10 rounded-full border border-[var(--control-border)] px-4 text-sm disabled:opacity-50"
                      >
                        {savingSlideId === slide.id
                          ? "Saving..."
                          : slide.isPublished
                            ? "Hide slide"
                            : "Publish slide"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteSlide(slide)}
                        disabled={busy || uploading}
                        className="min-h-10 rounded-full border border-red-300 px-4 text-sm text-red-700 disabled:opacity-50"
                      >
                        {deletingSlideId === slide.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

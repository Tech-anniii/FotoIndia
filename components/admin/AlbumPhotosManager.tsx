"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import type { CoupleAlbum, CoupleAlbumImage } from "@/lib/cms-types";
import { createClient } from "@/lib/supabase/client";
import { getCoupleAlbumImages } from "@/lib/supabase/albums";
import {
  addCoupleAlbumImagesAction,
  deleteCoupleAlbumImageAction,
  updateCoupleAlbumAction,
  updateCoupleAlbumImageOrderAction,
} from "@/app/admin/actions";

const BUCKET = "mg-entertainment-media";
const MAX_PHOTOS = 30;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

type SelectedPhoto = {
  file: File;
  preview: string;
};

type AlbumPhotosManagerProps = {
  album: CoupleAlbum;
  onAlbumUpdated: (album: CoupleAlbum) => void;
};

export default function AlbumPhotosManager({
  album,
  onAlbumUpdated,
}: AlbumPhotosManagerProps) {
  const [images, setImages] = useState<CoupleAlbumImage[]>([]);
  const [selectedPhotos, setSelectedPhotos] = useState<SelectedPhoto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [busyImageId, setBusyImageId] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const selectedPhotosRef = useRef<SelectedPhoto[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    selectedPhotosRef.current = selectedPhotos;
  }, [selectedPhotos]);

  useEffect(() => {
    return () => {
      selectedPhotosRef.current.forEach((photo) => {
        URL.revokeObjectURL(photo.preview);
      });
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadImages() {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const client = createClient();
        const result = await getCoupleAlbumImages(client, album.id);

        if (!cancelled) {
          setImages(result);
        }
      } catch {
        if (!cancelled) {
          setErrorMessage("Unable to load album photos. Please refresh.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadImages();

    return () => {
      cancelled = true;
    };
  }, [album.id]);

  function clearMessages() {
    setMessage("");
    setErrorMessage("");
  }

  async function refreshImages() {
    const client = createClient();
    const result = await getCoupleAlbumImages(client, album.id);
    setImages(result);
  }

  function handleFileSelection(event: ChangeEvent<HTMLInputElement>) {
    clearMessages();

    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (files.length === 0) return;

    if (images.length + selectedPhotos.length + files.length > MAX_PHOTOS) {
      setErrorMessage(
        `This album can contain a maximum of ${MAX_PHOTOS} photos.`,
      );
      return;
    }

    const validPhotos: SelectedPhoto[] = [];

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setErrorMessage(
          `${file.name} has an unsupported format. Use JPEG, PNG, WebP or AVIF.`,
        );
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        setErrorMessage(`${file.name} exceeds the 10 MB file limit.`);
        continue;
      }

      validPhotos.push({
        file,
        preview: URL.createObjectURL(file),
      });
    }

    setSelectedPhotos((current) => [...current, ...validPhotos]);
  }

  function removeSelectedPhoto(index: number) {
    setSelectedPhotos((current) => {
      const photo = current[index];

      if (photo) {
        URL.revokeObjectURL(photo.preview);
      }

      return current.filter((_, photoIndex) => photoIndex !== index);
    });
  }

  async function handleUpload() {
    if (selectedPhotos.length === 0 || isUploading) return;

    clearMessages();
    setIsUploading(true);
    setUploadProgress(0);

    const client = createClient();
    const uploadedPaths: string[] = [];

    try {
      const newImageRecords = [];

      for (let index = 0; index < selectedPhotos.length; index += 1) {
        const { file } = selectedPhotos[index];
        const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
        const storagePath = `albums/${album.slug}/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await client.storage
          .from(BUCKET)
          .upload(storagePath, file, {
            cacheControl: "3600",
            contentType: file.type,
            upsert: false,
          });

        if (uploadError) throw uploadError;

        uploadedPaths.push(storagePath);

        const { data } = client.storage.from(BUCKET).getPublicUrl(storagePath);

        newImageRecords.push({
          albumId: album.id,
          imageUrl: data.publicUrl,
          storagePath,
          alt: `${album.coupleNames} wedding photography`,
          sortOrder: images.length + index,
        });

        setUploadProgress(
          Math.round(((index + 1) / selectedPhotos.length) * 100),
        );
      }

      await addCoupleAlbumImagesAction(newImageRecords);

      await refreshImages();

      await refreshImages();

      selectedPhotos.forEach((photo) => {
        URL.revokeObjectURL(photo.preview);
      });

      setSelectedPhotos([]);
      setMessage(`${newImageRecords.length} photo(s) uploaded successfully.`);
    } catch (error) {
      if (uploadedPaths.length > 0) {
        const { error: cleanupError } = await client.storage
          .from(BUCKET)
          .remove(uploadedPaths);

        if (cleanupError) {
          console.error("Album upload cleanup failed:", cleanupError);
        }
      }

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Photo upload failed. Please try again.",
      );
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  }

  async function handleSetCover(image: CoupleAlbumImage) {
    if (busyImageId) return;

    clearMessages();
    setBusyImageId(image.id);

    try {
      const updatedAlbum = await updateCoupleAlbumAction(album.id, {
        coupleNames: album.coupleNames,
        slug: album.slug,
        description: album.description,
        coverImage: image.imageUrl,
        coverImagePath: image.storagePath,
        coverAlt: image.alt || `${album.coupleNames} wedding`,
        weddingDate: album.weddingDate ?? "",
        location: album.location ?? "",
        isPublished: album.isPublished,
        sortOrder: album.sortOrder,
      });

      onAlbumUpdated(updatedAlbum);
      setMessage("Album cover updated successfully.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to update cover.",
      );
    } finally {
      setBusyImageId(null);
    }
  }

  async function handleDelete(image: CoupleAlbumImage) {
    if (busyImageId) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this photo? This cannot be undone.",
    );

    if (!confirmed) return;

    clearMessages();
    setBusyImageId(image.id);

    const client = createClient();

    try {
      await deleteCoupleAlbumImageAction(image.id);

      const remainingImages = images.filter((item) => item.id !== image.id);

      setImages(remainingImages);

      const { error: storageError } = await client.storage
        .from(BUCKET)
        .remove([image.storagePath]);

      if (storageError) {
        console.error("Album photo storage cleanup failed:", storageError);
        setErrorMessage(
          "Photo record deleted, but its storage file could not be removed.",
        );
      } else {
        setMessage("Photo deleted successfully.");
      }

      if (album.coverImagePath === image.storagePath) {
        const nextCover = remainingImages[0];

        const updatedAlbum = await updateCoupleAlbumAction(album.id, {
          coupleNames: album.coupleNames,
          slug: album.slug,
          description: album.description,
          coverImage: nextCover?.imageUrl ?? "",
          coverImagePath: nextCover?.storagePath ?? "",
          coverAlt: nextCover?.alt ?? `${album.coupleNames} wedding`,
          weddingDate: album.weddingDate ?? "",
          location: album.location ?? "",
          isPublished: album.isPublished,
          sortOrder: album.sortOrder,
        });

        onAlbumUpdated(updatedAlbum);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to delete photo.",
      );
      await refreshImages().catch(() => undefined);
    } finally {
      setBusyImageId(null);
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= images.length || busyImageId) {
      return;
    }

    const currentImage = images[index];
    const targetImage = images[targetIndex];
    const temporaryOrder =
      Math.max(...images.map((image) => image.sortOrder)) + 1;

    clearMessages();
    setBusyImageId(currentImage.id);

    try {
      await updateCoupleAlbumImageOrderAction(currentImage.id, temporaryOrder);

      await updateCoupleAlbumImageOrderAction(
        targetImage.id,
        currentImage.sortOrder,
      );

      await updateCoupleAlbumImageOrderAction(
        currentImage.id,
        targetImage.sortOrder,
      );

      await refreshImages();
      setMessage("Photo order updated.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to reorder photos.",
      );
      await refreshImages().catch(() => undefined);
    } finally {
      setBusyImageId(null);
    }
  }

  return (
    <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-neutral-900">
            Album photos
          </h3>
          <p className="mt-1 text-sm text-neutral-500">
            {images.length} of {MAX_PHOTOS} photos uploaded
          </p>
        </div>

        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
          {album.coupleNames}
        </span>
      </div>

      <div className="mt-5 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-5">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          onChange={handleFileSelection}
          disabled={isUploading || images.length >= MAX_PHOTOS}
          className="hidden"
        />

        <div className="text-center">
          <p className="text-sm font-medium text-neutral-800">
            Add wedding photos
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            JPEG, PNG, WebP or AVIF · Maximum 10 MB per photo
          </p>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading || images.length >= MAX_PHOTOS}
            className="mt-4 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Choose photos
          </button>
        </div>
      </div>

      {selectedPhotos.length > 0 && (
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-sm font-semibold text-neutral-800">
              Selected photos ({selectedPhotos.length})
            </h4>

            <button
              type="button"
              onClick={() => {
                selectedPhotos.forEach((photo) => {
                  URL.revokeObjectURL(photo.preview);
                });
                setSelectedPhotos([]);
              }}
              disabled={isUploading}
              className="text-xs font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
            >
              Clear selection
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {selectedPhotos.map((photo, index) => (
              <div
                key={`${photo.file.name}-${index}`}
                className="relative overflow-hidden rounded-lg border border-neutral-200"
              >
                <Image
                  src={photo.preview}
                  alt={photo.file.name}
                  width={400}
                  height={400}
                  unoptimized
                  className="aspect-square w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => removeSelectedPhoto(index)}
                  disabled={isUploading}
                  aria-label={`Remove ${photo.file.name}`}
                  className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs text-white disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleUpload}
            disabled={isUploading}
            className="mt-4 w-full rounded-lg bg-neutral-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isUploading
              ? `Uploading... ${uploadProgress}%`
              : `Upload ${selectedPhotos.length} photo(s)`}
          </button>

          {isUploading && (
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-200"
              role="progressbar"
              aria-valuenow={uploadProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-neutral-900 transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}
        </div>
      )}

      {message && (
        <p className="mt-4 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
          {message}
        </p>
      )}

      {errorMessage && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {errorMessage}
        </p>
      )}

      <div className="mt-6">
        <h4 className="mb-3 text-sm font-semibold text-neutral-800">
          Uploaded photos
        </h4>

        {isLoading ? (
          <p className="text-sm text-neutral-500">Loading photos...</p>
        ) : images.length === 0 ? (
          <p className="rounded-lg bg-neutral-50 p-5 text-center text-sm text-neutral-500">
            No photos added to this album yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((image, index) => {
              const isCover = album.coverImagePath === image.storagePath;
              const isBusy = busyImageId === image.id;

              return (
                <div
                  key={image.id}
                  className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
                >
                  <div className="relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.alt || album.coupleNames}
                      width={400}
                      height={400}
                      unoptimized
                      className="aspect-square w-full object-cover"
                    />

                    {isCover && (
                      <span className="absolute left-2 top-2 rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-semibold text-white">
                        COVER
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-neutral-500">
                        Photo {index + 1}
                      </span>

                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => handleMove(index, -1)}
                          disabled={index === 0 || Boolean(busyImageId)}
                          aria-label="Move photo up"
                          className="rounded border border-neutral-200 px-2 py-1 text-xs disabled:opacity-30"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMove(index, 1)}
                          disabled={
                            index === images.length - 1 || Boolean(busyImageId)
                          }
                          aria-label="Move photo down"
                          className="rounded border border-neutral-200 px-2 py-1 text-xs disabled:opacity-30"
                        >
                          ↓
                        </button>
                      </div>
                    </div>

                    {!isCover && (
                      <button
                        type="button"
                        onClick={() => handleSetCover(image)}
                        disabled={Boolean(busyImageId)}
                        className="w-full rounded-md border border-neutral-300 px-2 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 disabled:opacity-50"
                      >
                        {isBusy ? "Please wait..." : "Set as cover"}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(image)}
                      disabled={Boolean(busyImageId)}
                      className="w-full rounded-md border border-red-200 px-2 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      {isBusy ? "Please wait..." : "Delete photo"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

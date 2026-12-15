
"use client";

import { useEffect, useId, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type ImageUploadProps = {
  value: string;
  alt: string;
  onChange: (url: string) => void;
  folder: "services" | "gallery" | "blog" | "about";
};

const BUCKET = "mg-entertainment-media";
const MAX_SIZE = 10 * 1024 * 1024;

export default function ImageUpload({
  value,
  alt,
  onChange,
  folder,
}: ImageUploadProps) {
  const inputId = useId();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadSucceeded, setUploadSucceeded] = useState(false);
  const [invalidFile, setInvalidFile] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!preview.startsWith("blob:")) return;

    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function handleFileChange(selected: File | null) {
    setError("");
    setInvalidFile(false);
    setUploadSucceeded(false);
    setFile(null);
    setPreview("");

    if (!selected) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(selected.type)) {
      setError("Please select a JPEG, PNG, WebP, or AVIF image.");
      setInvalidFile(true);
      return;
    }

    if (selected.size > MAX_SIZE) {
      setError("Image size must be 10 MB or less.");
      setInvalidFile(true);
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  async function handleUpload() {
    if (!file) {
      setError("Please select an image first.");
      setInvalidFile(true);
      return;
    }

    setUploading(true);
    setError("");
    setInvalidFile(false);
    setUploadSucceeded(false);

    try {
      const supabase = createClient();

      const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const filePath = `${folder}/${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(filePath, file, {
          cacheControl: "31536000",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from(BUCKET)
        .getPublicUrl(filePath);

      onChange(data.publicUrl);
      setFile(null);
      setPreview("");
      setUploadSucceeded(true);
    } catch {
      setError("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="grid gap-3">
      <label htmlFor={inputId} className="text-sm font-medium">
        Upload Image
      </label>

      {preview || value ? (
        // Native img previews support local blob URLs and arbitrary existing image URLs.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview || value}
          alt={alt.trim() || "Selected image preview"}
          className="h-48 w-full rounded-xl border object-cover"
        />
      ) : (
        <div className="flex h-40 items-center justify-center rounded-xl border border-dashed text-sm text-gray-600">
          No image selected
        </div>
      )}

      <input
        id={inputId}
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={(event) =>
          handleFileChange(event.target.files?.[0] ?? null)
        }
        disabled={uploading}
        aria-invalid={Boolean(error && invalidFile)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className="block w-full rounded-lg border border-[var(--control-border)] bg-white px-3 py-2 text-sm"
      />

      {file && (
        <button
          type="button"
          onClick={handleUpload}
          disabled={uploading}
          aria-busy={uploading}
          className="min-h-11 w-fit rounded-full bg-black px-5 py-2.5 text-sm text-white disabled:cursor-wait disabled:bg-neutral-600"
        >
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      )}

      {uploading && (
        <p role="status" className="text-sm text-neutral-700">
          Uploading image...
        </p>
      )}

      {error && (
        <p id={`${inputId}-error`} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {uploadSucceeded && (
        <p role="status" className="break-all text-xs text-green-700">
          Image uploaded successfully.
        </p>
      )}
    </div>
  );
}

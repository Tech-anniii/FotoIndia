
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const BUCKET = "mg-entertainment-media";
const PAGE_SIZE = 100;

type StorageFile = {
  id: string;
  name: string;
  path: string;
  folder: string;
  size: number | null;
  contentType: string;
  createdAt: string | null;
  url: string;
};

type FileFilter = "all" | "images" | "videos" | "other";

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export default function StorageManager() {
  const [client] = useState(() => createClient());
  const [files, setFiles] = useState<StorageFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FileFilter>("all");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [previewFile, setPreviewFile] = useState<StorageFile | null>(null);

  const loadStorage = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const discoveredFiles: StorageFile[] = [];
      const foldersToScan = [""];
      const scannedFolders = new Set<string>();

      while (foldersToScan.length > 0) {
        const folder = foldersToScan.shift()!;

        if (scannedFolders.has(folder)) continue;
        scannedFolders.add(folder);

        for (let offset = 0; ; offset += PAGE_SIZE) {
          const { data, error: listError } = await client.storage
            .from(BUCKET)
            .list(folder, {
              limit: PAGE_SIZE,
              offset,
              sortBy: { column: "name", order: "asc" },
            });

          if (listError) throw listError;

          const entries = data ?? [];

          for (const entry of entries) {
            const path = folder ? `${folder}/${entry.name}` : entry.name;

            // Supabase represents folders with a null ID.
            if (!entry.id) {
              foldersToScan.push(path);
              continue;
            }

            const metadata = entry.metadata as
              | { size?: number; mimetype?: string; contentType?: string }
              | null;

            const { data: publicUrlData } = client.storage
              .from(BUCKET)
              .getPublicUrl(path);

            discoveredFiles.push({
              id: path,
              name: entry.name,
              path,
              folder: folder || "Root",
              size:
                typeof metadata?.size === "number"
                  ? metadata.size
                  : null,
              contentType:
                metadata?.mimetype ||
                metadata?.contentType ||
                "Unknown",
              createdAt: entry.created_at ?? null,
              url: publicUrlData.publicUrl,
            });
          }

          if (entries.length < PAGE_SIZE) break;
        }
      }

      setFiles(
        discoveredFiles.sort((a, b) =>
          a.path.localeCompare(b.path),
        ),
      );
    } catch (err) {
      console.error("Storage listing failed:", err);
      setError(
        "Unable to read Supabase Storage. Check your Storage SELECT policies and try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [client]);

  useEffect(() => {
    void loadStorage();
  }, [loadStorage]);

  const folders = useMemo(
    () => [...new Set(files.map((file) => file.folder))].sort(),
    [files],
  );

  const totalSize = files.reduce(
    (total, file) => total + (file.size ?? 0),
    0,
  );

  const filteredFiles = useMemo(() => {
    return files.filter((file) => {
      const matchesSearch =
        file.name.toLowerCase().includes(search.toLowerCase()) ||
        file.path.toLowerCase().includes(search.toLowerCase());

      const matchesFolder =
        selectedFolder === "all" || file.folder === selectedFolder;

      const type = file.contentType.toLowerCase();

      const matchesType =
        filter === "all" ||
        (filter === "images" && type.startsWith("image/")) ||
        (filter === "videos" && type.startsWith("video/")) ||
        (filter === "other" &&
          !type.startsWith("image/") &&
          !type.startsWith("video/"));

      return matchesSearch && matchesFolder && matchesType;
    });
  }, [files, search, selectedFolder, filter]);

  const imageCount = files.filter((file) =>
    file.contentType.toLowerCase().startsWith("image/"),
  ).length;

  const videoCount = files.filter((file) =>
    file.contentType.toLowerCase().startsWith("video/"),
  ).length;

  return (
    <section>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-black/60">
            Supabase Storage
          </p>
          <h2 className="mt-3 text-4xl font-serif sm:text-5xl">
            Storage
          </h2>
          <p className="mt-4 text-sm text-black/60">
            Browse files stored in the FotoIndia media bucket.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadStorage()}
          disabled={loading}
          className="rounded-full border border-[var(--control-border)] bg-white px-5 py-3 text-sm disabled:opacity-50"
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-black/10 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-black/50">Bucket</p>
            <p className="mt-1 font-medium">{BUCKET}</p>
          </div>
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-800">
            Read only
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Total files", files.length.toLocaleString()],
            ["Total size", formatSize(totalSize)],
            ["Images", imageCount.toLocaleString()],
            ["Videos", videoCount.toLocaleString()],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl bg-[#f5f2ed] p-4"
            >
              <p className="text-sm text-black/55">{label}</p>
              <p className="mt-2 text-2xl font-semibold">{value}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-black/45">
          File totals and sizes are calculated from the metadata
          accessible in this bucket. They are not your Supabase
          project-wide billing usage figures.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
        <div className="grid gap-3 md:grid-cols-3">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search file name or path..."
            className="min-h-11 rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 text-sm"
          />

          <select
            value={selectedFolder}
            onChange={(event) => setSelectedFolder(event.target.value)}
            className="min-h-11 rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 text-sm"
          >
            <option value="all">All folders</option>
            {folders.map((folder) => (
              <option key={folder} value={folder}>
                {folder}
              </option>
            ))}
          </select>

          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as FileFilter)
            }
            className="min-h-11 rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 text-sm"
          >
            <option value="all">All file types</option>
            <option value="images">Images</option>
            <option value="videos">Videos</option>
            <option value="other">Other files</option>
          </select>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-b border-black/10 pb-4">
          <h3 className="font-semibold">Stored files</h3>
          <p className="text-xs text-black/50">
            {filteredFiles.length} of {files.length} files
          </p>
        </div>

        {loading ? (
          <p className="py-12 text-center text-sm text-black/50">
            Fetching files from Supabase Storage...
          </p>
        ) : filteredFiles.length === 0 ? (
          <p className="py-12 text-center text-sm text-black/50">
            {files.length
              ? "No files match your filters."
              : "No files found in this bucket."}
          </p>
        ) : (
          <div className="mt-4 divide-y divide-black/5">
            {filteredFiles.map((file) => {
              const isImage = file.contentType.startsWith("image/");
              const isVideo = file.contentType.startsWith("video/");

              return (
                <article
                  key={file.path}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center"
                >
                  <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f1e9e1]">
                    {isImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={file.url}
                        alt={file.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-medium uppercase text-black/50">
                        {isVideo ? "Video" : "File"}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="break-all text-sm font-medium">
                      {file.name}
                    </p>
                    <p className="mt-1 break-all text-xs text-black/50">
                      {file.path}
                    </p>
                    <p className="mt-2 text-xs text-black/50">
                      {file.contentType} ·{" "}
                      {file.size === null
                        ? "Size unknown"
                        : formatSize(file.size)}
                      {file.createdAt &&
                        ` · ${new Date(file.createdAt).toLocaleDateString()}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewFile(file)}
                    className="min-h-10 shrink-0 rounded-full border border-[var(--control-border)] px-4 py-2 text-sm"
                  >
                    Preview
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {previewFile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="presentation"
          onClick={() => setPreviewFile(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Preview ${previewFile.name}`}
            className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-2xl bg-white p-4 sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="break-all font-semibold">
                  {previewFile.name}
                </h3>
                <p className="mt-1 text-xs text-black/50">
                  {previewFile.path}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                className="rounded-full border border-black/15 px-4 py-2 text-sm"
              >
                Close
              </button>
            </div>

            {previewFile.contentType.startsWith("image/") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewFile.url}
                alt={previewFile.name}
                className="mx-auto max-h-[70vh] max-w-full object-contain"
              />
            ) : previewFile.contentType.startsWith("video/") ? (
              <video
                src={previewFile.url}
                controls
                playsInline
                className="mx-auto max-h-[70vh] max-w-full"
              />
            ) : (
              <p className="py-10 text-center text-sm text-black/60">
                Preview is not available for this file type.
              </p>
            )}

            <p className="mt-4 break-all text-xs text-black/50">
              {previewFile.url}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

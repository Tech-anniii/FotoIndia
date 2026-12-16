"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Maximize2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  createCoupleAlbumAction,
  updateCoupleAlbumAction,
  deleteCoupleAlbumAction,
} from "@/app/admin/actions";
import { getCoupleAlbums } from "@/lib/supabase/albums";
import type { CoupleAlbum, CoupleAlbumInput } from "@/lib/cms-types";

import AlbumPhotosManager from "@/components/admin/AlbumPhotosManager";

const emptyForm = (): CoupleAlbumInput => ({
  coupleNames: "",
  slug: "",
  description: "",
  coverImage: "",
  coverImagePath: "",
  coverAlt: "",
  weddingDate: "",
  location: "",
  isPublished: false,
  sortOrder: 0,
});

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AlbumsManager() {
  const [client] = useState(() => createClient());
  const [albums, setAlbums] = useState<CoupleAlbum[]>([]);
  const [form, setForm] = useState<CoupleAlbumInput>(emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadAlbums = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getCoupleAlbums(client, false);
      setAlbums(data);
    } catch {
      setError("Unable to load albums. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, [client]);
  const [expandedAlbumId, setExpandedAlbumId] = useState<string | null>(null);

  useEffect(() => {
    void loadAlbums();
  }, [loadAlbums]);

  function resetForm() {
    setForm(emptyForm());
    setEditingId(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const input: CoupleAlbumInput = {
      ...form,
      coupleNames: form.coupleNames.trim(),
      slug: form.slug.trim().toLowerCase(),
      description: form.description?.trim() ?? "",
      location: form.location?.trim() ?? "",
      coverAlt: form.coverAlt?.trim() ?? "",
      sortOrder: Number(form.sortOrder),
    };

    if (input.coupleNames.length < 2) {
      setError("Enter the couple's names.");
      return;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug)) {
      setError("Use a valid URL slug, such as rahul-and-priya.");
      return;
    }

    if (
      albums.some(
        (album) => album.slug === input.slug && album.id !== editingId,
      )
    ) {
      setError("This album URL already exists.");
      return;
    }

    if (!Number.isInteger(input.sortOrder) || input.sortOrder < 0) {
      setError("Sort order must be a non-negative whole number.");
      return;
    }

    setSaving(true);

    try {
      if (editingId) {
        const updated = await updateCoupleAlbumAction(editingId, input);

        setAlbums((current) =>
          current.map((album) => (album.id === updated.id ? updated : album)),
        );

        setMessage("Album updated successfully.");
      } else {
        const created = await createCoupleAlbumAction(input);

        setAlbums((current) => [...current, created]);
        setMessage("Album created successfully.");
      }

      resetForm();
    } catch {
      setError("Unable to save the album. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(album: CoupleAlbum) {
    setForm({
      coupleNames: album.coupleNames,
      slug: album.slug,
      description: album.description,
      coverImage: album.coverImage,
      coverImagePath: album.coverImagePath,
      coverAlt: album.coverAlt,
      weddingDate: album.weddingDate ?? "",
      location: album.location ?? "",
      isPublished: album.isPublished,
      sortOrder: album.sortOrder,
    });

    setEditingId(album.id);
    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(album: CoupleAlbum) {
    const confirmed = window.confirm(
      `Delete the album "${album.coupleNames}"? Its photo records will also be deleted.`,
    );

    if (!confirmed) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await deleteCoupleAlbumAction(album.id);

      setAlbums((current) => current.filter((item) => item.id !== album.id));

      if (editingId === album.id) resetForm();

      setMessage(
        "Album deleted. Storage photo cleanup will be handled in the photo-management step.",
      );
    } catch {
      setError("Unable to delete this album. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const handleAlbumUpdated = useCallback((updatedAlbum: CoupleAlbum) => {
    setAlbums((current) =>
      current.map((album) =>
        album.id === updatedAlbum.id ? updatedAlbum : album,
      ),
    );
  }, []);

  return (
    <section>
      <p className="text-xs uppercase tracking-[0.25em] text-black/60">
        Content Management
      </p>

      <h2 className="mt-3 text-4xl font-serif sm:text-5xl">Couple Albums</h2>

      <p className="mt-4 max-w-2xl text-black/60">
        Create and manage individual wedding albums. Each album will support
        multiple photographs.
      </p>

      <div className="mt-10 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
        <h3 className="mb-6 text-xl font-semibold">
          {editingId ? "Edit Album" : "Create New Album"}
        </h3>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="album-couple-names">Couple Names</label>
              <input
                id="album-couple-names"
                required
                value={form.coupleNames}
                onChange={(event) => {
                  const value = event.target.value;

                  setForm((current) => ({
                    ...current,
                    coupleNames: value,
                    slug: editingId ? current.slug : makeSlug(value),
                  }));
                }}
                placeholder="Rahul & Priya"
                className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              />
            </div>

            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="album-slug">Album URL Slug</label>
              <input
                id="album-slug"
                required
                value={form.slug}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    slug: event.target.value.toLowerCase(),
                  }))
                }
                placeholder="rahul-and-priya"
                className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="album-date">Wedding Date</label>
              <input
                id="album-date"
                type="date"
                value={form.weddingDate ?? ""}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    weddingDate: event.target.value,
                  }))
                }
                className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              />
            </div>

            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="album-location">Location</label>
              <input
                id="album-location"
                value={form.location ?? ""}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    location: event.target.value,
                  }))
                }
                placeholder="Bengaluru"
                className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              />
            </div>
          </div>

          <div className="grid gap-2 text-sm font-medium">
            <label htmlFor="album-description">Description</label>
            <textarea
              id="album-description"
              rows={4}
              value={form.description ?? ""}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              placeholder="A short description of the wedding..."
              className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="album-sort">Display Order</label>
              <input
                id="album-sort"
                type="number"
                min="0"
                step="1"
                value={form.sortOrder}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    sortOrder: Number(event.target.value),
                  }))
                }
                className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              />
            </div>

            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="album-cover-alt">Cover Image Alt Text</label>
              <input
                id="album-cover-alt"
                value={form.coverAlt ?? ""}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    coverAlt: event.target.value,
                  }))
                }
                placeholder="Wedding photograph of Rahul and Priya"
                className="rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              />
            </div>
          </div>

          <label className="flex min-h-11 items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  isPublished: event.target.checked,
                }))
              }
            />
            Publish this album on the website
          </label>

          {error && (
            <p role="alert" className="text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#171513] px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Album"
                  : "Create Album"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="rounded-full border border-[var(--control-border)] px-6 py-3 text-sm"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {message && (
        <p role="status" className="mt-5 text-sm text-green-800">
          {message}
        </p>
      )}

      <div className="mt-10">
        <h3 className="mb-5 text-xl font-semibold">
          Existing Albums ({albums.length})
        </h3>

        {loading ? (
          <p className="text-sm text-black/60">Loading albums...</p>
        ) : albums.length ? (
          <div className="grid gap-4">
            {albums.map((album) => {
              const isExpanded = expandedAlbumId === album.id;

              return (
                <article
                  key={album.id}
                  className="rounded-2xl border border-black/10 bg-white p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h4 className="font-semibold">{album.coupleNames}</h4>

                      <p className="mt-1 break-all text-sm text-black/60">
                        /albums/{album.slug}
                      </p>

                      <p className="mt-2 text-xs text-black/60">
                        Order: {album.sortOrder} ·{" "}
                        {album.isPublished ? "Published" : "Draft"}
                      </p>

                      {album.coverImage && (
                        <p className="mt-1 text-xs text-green-700">
                          Cover photo selected
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedAlbumId((current) =>
                            current === album.id ? null : album.id,
                          )
                        }
                        aria-label={
                          isExpanded
                            ? `Close photos for ${album.coupleNames}`
                            : `Manage photos for ${album.coupleNames}`
                        }
                        title={isExpanded ? "Close photos" : "Manage photos"}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171513] text-white transition-colors hover:bg-[#302820]"
                      >
                        {isExpanded ? (
                          <X size={19} aria-hidden="true" />
                        ) : (
                          <Maximize2 size={19} aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleEdit(album)}
                        className="rounded-full border border-[var(--control-border)] px-4 py-2 text-sm"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => void handleDelete(album)}
                        className="rounded-full border border-red-700 px-4 py-2 text-sm text-red-700 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <AlbumPhotosManager
                      album={album}
                      onAlbumUpdated={handleAlbumUpdated}
                    />
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-black/15 p-8 text-center text-sm text-black/60">
            No couple albums created yet.
          </p>
        )}
      </div>
    </section>
  );
}

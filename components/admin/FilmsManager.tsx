"use client";


import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";

import type { Film, FilmInput } from "@/lib/cms-types";
import { createClient } from "@/lib/supabase/client";
import { getFilms, getFeaturedServiceHeroFilm } from "@/lib/supabase/films";

import {
  createFilmAction,
  updateFilmAction,
  deleteFilmAction,
  setFeaturedFilmAction,
  setFeaturedServiceHeroFilmAction,
} from "@/app/admin/actions";

const emptyFilm = (): FilmInput => ({
  title: "",
  description: "",
  youtubeUrl: "",
  youtubeVideoId: "",
  thumbnailUrl: "",
  isPublished: false,
  sortOrder: 0,
});

function extractYouTubeVideoId(value: string): string | null {
  try {
    const url = new URL(value.trim());

    if (url.protocol !== "https:") return null;

    const host = url.hostname.toLowerCase();
    const allowedHosts = [
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "youtu.be",
      "www.youtu.be",
      "youtube-nocookie.com",
      "www.youtube-nocookie.com",
    ];

    if (!allowedHosts.includes(host)) return null;

    let videoId = "";

    if (host === "youtu.be" || host === "www.youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (url.pathname === "/watch") {
      videoId = url.searchParams.get("v") ?? "";
    } else {
      const match = url.pathname.match(/^\/(embed|shorts|live)\/([^/]+)/);
      videoId = match?.[2] ?? "";
    }

    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}

export default function FilmsManager() {
  const [client] = useState(() => createClient());
  const [films, setFilms] = useState<Film[]>([]);
  const [form, setForm] = useState<FilmInput>(emptyFilm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [serviceHeroFilmId, setServiceHeroFilmId] = useState<string | null>(
    null,
  );

  const loadFilms = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [result, serviceHeroFilm] = await Promise.all([
        getFilms(client),
        getFeaturedServiceHeroFilm(client),
      ]);

      setFilms(result);
      setServiceHeroFilmId(serviceHeroFilm?.id ?? null);
    } catch {
      setError("Unable to load films. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, [client]);

  useEffect(() => {
    void loadFilms();
  }, [loadFilms]);

  function resetForm() {
    setForm(emptyFilm());
    setEditingId(null);
  }

  function handleEdit(film: Film) {
    setError("");
    setMessage("");
    setEditingId(film.id);
    setForm({
      title: film.title,
      description: film.description,
      youtubeUrl: film.youtubeUrl,
      youtubeVideoId: film.youtubeVideoId,
      thumbnailUrl: film.thumbnailUrl,
      isPublished: film.isPublished,
      sortOrder: film.sortOrder,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const title = form.title.trim();
    const youtubeUrl = form.youtubeUrl.trim();
    const videoId = extractYouTubeVideoId(youtubeUrl);

    if (title.length < 2 || title.length > 150) {
      setError("Enter a title between 2 and 150 characters.");
      return;
    }

    if (!videoId) {
      setError("Enter a valid YouTube video URL.");
      return;
    }

    if (!Number.isInteger(form.sortOrder) || form.sortOrder < 0) {
      setError("Display order must be a non-negative whole number.");
      return;
    }

    const input: FilmInput = {
      ...form,
      title,
      youtubeUrl,
      youtubeVideoId: videoId,
      thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    };

    setSaving(true);

    try {
      const saved = editingId
        ? await updateFilmAction(editingId, input)
        : await createFilmAction(input);

      setFilms((current) => {
        const updated = editingId
          ? current.map((film) => (film.id === saved.id ? saved : film))
          : [...current, saved];

        return updated.sort(
          (a, b) =>
            a.sortOrder - b.sortOrder || b.createdAt.localeCompare(a.createdAt),
        );
      });

      if (!saved.isPublished && serviceHeroFilmId === saved.id) {
        setServiceHeroFilmId(null);
      }

      setMessage(
        editingId ? "Film updated successfully." : "Film added successfully.",
      );

      resetForm();
    } catch {
      setError(
        "Unable to save the film. Please check the details and try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleSetFeatured(film: Film) {
    if (!film.isPublished || film.isFeatured || saving) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await setFeaturedFilmAction(film.id);

      const refreshedFilms = await getFilms(client);
      setFilms(refreshedFilms);

      setMessage(`"${film.title}" is now the homepage featured film.`);
    } catch {
      setError(
        "Unable to update the homepage featured film. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleSetServiceHeroFeatured(film: Film) {
    if (!film.isPublished || serviceHeroFilmId === film.id || saving) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await setFeaturedServiceHeroFilmAction(film.id);

      const selectedFilm = await getFeaturedServiceHeroFilm(client);
      setServiceHeroFilmId(selectedFilm?.id ?? null);

      setMessage(`"${film.title}" is now the featured Service Page Hero film.`);
    } catch {
      setError(
        "Unable to update the Service Page Hero film. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(film: Film) {
    if (!window.confirm(`Delete "${film.title}"?`)) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      await deleteFilmAction(film.id);
      setFilms((current) => current.filter((item) => item.id !== film.id));

      if (serviceHeroFilmId === film.id) {
        setServiceHeroFilmId(null);
      }

      setMessage("Film deleted successfully.");

      if (editingId === film.id) resetForm();
    } catch {
      setError("Unable to delete this film. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <p className="text-xs uppercase tracking-[0.25em] text-black/60">
        Content Management
      </p>

      <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Films</h2>

      <p className="mt-4 max-w-2xl text-black/60">
        Manage the wedding films and videos displayed on the FotoIndia website.
        Add YouTube links, update details, and control publication order.
      </p>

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

      <div className="mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
        <h3 className="text-xl font-semibold">
          {editingId ? "Edit Film" : "Add New Film"}
        </h3>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
          <div className="grid gap-2 text-sm font-medium">
            <label htmlFor="film-title">Film Title (required)</label>
            <input
              id="film-title"
              name="title"
              required
              minLength={2}
              maxLength={150}
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
              placeholder="Aarav & Meera — Wedding Film"
              className="w-full rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
            />
          </div>

          <div className="grid gap-2 text-sm font-medium">
            <label htmlFor="film-youtube-url">
              YouTube Video URL (required)
            </label>
            <input
              id="film-youtube-url"
              name="youtubeUrl"
              type="url"
              required
              value={form.youtubeUrl}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  youtubeUrl: event.target.value,
                }))
              }
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
            />
            <p className="text-xs font-normal text-black/55">
              Supports YouTube watch, youtu.be, Shorts, embed, and live URLs.
            </p>
          </div>

          <div className="grid gap-2 text-sm font-medium">
            <label htmlFor="film-description">Description</label>
            <textarea
              id="film-description"
              name="description"
              rows={4}
              maxLength={2000}
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              placeholder="A short description of this film..."
              className="w-full rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2 text-sm font-medium">
              <label htmlFor="film-order">Display Order</label>
              <input
                id="film-order"
                name="sortOrder"
                type="number"
                min={0}
                step={1}
                value={form.sortOrder}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    sortOrder: Number(event.target.value),
                  }))
                }
                className="w-full rounded-xl border border-[var(--control-border)] bg-[#faf9f7] px-4 py-3 font-normal"
              />
            </div>

            <label className="flex min-h-11 items-center gap-3 self-end text-sm">
              <input
                type="checkbox"
                name="isPublished"
                checked={form.isPublished}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    isPublished: event.target.checked,
                  }))
                }
              />
              Publish this film on the website
            </label>
          </div>

          {form.youtubeUrl.trim() && <YouTubePreview url={form.youtubeUrl} />}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#171513] px-6 py-3 text-sm font-medium text-white disabled:cursor-wait disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Update Film" : "Add Film"}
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

      <div className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold">Existing Films</h3>
          <span className="text-sm text-black/60">
            {films.length} film{films.length === 1 ? "" : "s"}
          </span>
        </div>

        {loading ? (
          <p className="rounded-2xl bg-white p-8 text-center text-sm text-black/60">
            Loading films...
          </p>
        ) : films.length ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {films.map((film) => (
              <article
                key={film.id}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white"
              >
                <div className="relative aspect-video bg-[#e7e0d6]">
                  {film.thumbnailUrl ? (
                    <Image
                      src={film.thumbnailUrl}
                      alt={`Thumbnail for ${film.title}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-black/50">
                      No thumbnail available
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h4 className="font-semibold">{film.title}</h4>

                  <p className="mt-2 line-clamp-3 text-sm text-black/60">
                    {film.description || "No description added."}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span
                      className={`rounded-full px-3 py-1 ${
                        film.isPublished
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {film.isPublished ? "Published" : "Draft"}
                    </span>
                    <span className="rounded-full bg-[#f1eee9] px-3 py-1 text-black/65">
                      Order: {film.sortOrder}
                    </span>
                    {film.isFeatured && (
                      <span className="rounded-full bg-[#e8dfd0] px-3 py-1 font-medium text-[#60452f]">
                        Homepage Featured
                      </span>
                    )}

                    {serviceHeroFilmId === film.id && (
                      <span className="rounded-full bg-[#e7e0d6] px-3 py-1 font-medium text-[#60452f]">
                        Service Page Hero
                      </span>
                    )}
                  </div>

                  <a
                    href={film.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm underline underline-offset-4"
                  >
                    Open on YouTube
                  </a>

                  <button
                    type="button"
                    onClick={() => void handleSetFeatured(film)}
                    disabled={saving || !film.isPublished || film.isFeatured}
                    className="mt-4 w-full rounded-full border border-[#8b735b] px-4 py-3 text-sm font-medium text-[#60452f] transition hover:bg-[#f1eee9] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {film.isFeatured
                      ? "Currently Featured on Homepage"
                      : !film.isPublished
                        ? "Publish film to feature it"
                        : "Set as Homepage Featured Film"}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleSetServiceHeroFeatured(film)}
                    disabled={
                      saving ||
                      !film.isPublished ||
                      serviceHeroFilmId === film.id
                    }
                    className="mt-3 w-full rounded-full border border-[#8b735b] px-4 py-3 text-sm font-medium text-[#60452f] transition hover:bg-[#f1eee9] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {serviceHeroFilmId === film.id
                      ? "Currently Used on Service Pages"
                      : !film.isPublished
                        ? "Publish film to use it"
                        : "Set as Service Page Hero Film"}
                  </button>

                  <div className="mt-5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(film)}
                      disabled={saving}
                      className="flex-1 rounded-full border border-[var(--control-border)] py-2 text-sm disabled:opacity-50"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleDelete(film)}
                      disabled={saving}
                      className="flex-1 rounded-full border border-red-700 py-2 text-sm text-red-700 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-black/15 bg-white p-8 text-center text-sm text-black/60">
            No films added yet. Add your first YouTube film above.
          </div>
        )}
      </div>
    </section>
  );
}

function YouTubePreview({ url }: { url: string }) {
  const videoId = extractYouTubeVideoId(url);

  if (!videoId) {
    return (
      <p className="text-sm text-amber-700">
        Enter a valid YouTube URL to preview its thumbnail.
      </p>
    );
  }

  return (
    <div className="max-w-md">
      <p className="mb-2 text-sm font-medium">YouTube Thumbnail Preview</p>
      <div className="relative aspect-video overflow-hidden rounded-xl bg-[#e7e0d6]">
        <Image
          src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
          alt="YouTube video thumbnail preview"
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 448px"
          className="object-cover"
        />
      </div>
    </div>
  );
}


"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

type FilmItem = {
  id: string;
  title: string;
  description: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnailUrl: string;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

type FilmsGalleryProps = {
  films: FilmItem[];
};

export default function FilmsGallery({ films }: FilmsGalleryProps) {
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);

  useEffect(() => {
    if (!activeFilm) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveFilm(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeFilm]);

  if (films.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-serif text-3xl text-[#3b2922]">
          Films coming soon
        </p>
        <p className="mt-4 text-sm text-[#806e63]">
          We are preparing our latest wedding films. Please check back soon.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {films.map((film, index) => {
          const thumbnail =
            film.thumbnailUrl ||
            `https://img.youtube.com/vi/${film.youtubeVideoId}/hqdefault.jpg`;

          return (
            <button
              key={film.id}
              type="button"
              onClick={() => setActiveFilm(film)}
              aria-label={`Play ${film.title}`}
              className="group overflow-hidden rounded-xl bg-white text-left shadow-[0_16px_45px_rgba(54,39,29,0.12)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(54,39,29,0.2)]"
            >
              <div className="relative aspect-video overflow-hidden rounded-t-xl bg-[#e7e0d6]">
                <Image
                  src={thumbnail}
                  alt={`${film.title} video thumbnail`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  unoptimized
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-300 group-hover:bg-black/40">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/10 text-white shadow-lg backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#35231c]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-1 h-6 w-6"
                      aria-hidden="true"
                    >
                      <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                    </svg>
                  </span>
                </div>
                <span className="absolute left-4 top-4 rounded-full border border-white/50 bg-black/35 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                  Film {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="border-b border-[#38271f]/15 px-5 py-5 sm:px-6">
                <h3 className="font-serif text-2xl leading-snug text-[#38271f] transition-colors group-hover:text-[#987254]">
                  {film.title}
                </h3>

                {film.description && (
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#82736a]">
                    {film.description}
                  </p>
                )}

                <span className="mt-4 inline-flex items-center gap-2 text-sm text-[#987254]">
                  Watch film
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {activeFilm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFilm.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={() => setActiveFilm(null)}
        >
          <button
            type="button"
            onClick={() => setActiveFilm(null)}
            aria-label="Close video"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/15"
          >
            <X size={19} aria-hidden="true" />
          </button>

          <div
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-video overflow-hidden bg-black shadow-2xl">
              <iframe
                key={activeFilm.id}
                src={`https://www.youtube-nocookie.com/embed/${activeFilm.youtubeVideoId}?autoplay=1&rel=0`}
                title={activeFilm.title}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="mt-5 text-center">
              <h3 className="font-serif text-xl text-white sm:text-2xl">
                {activeFilm.title}
              </h3>

              {activeFilm.description && (
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-white/65">
                  {activeFilm.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

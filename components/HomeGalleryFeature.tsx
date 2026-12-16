
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Film,
  Image as ImageIcon,
} from "lucide-react";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import { createClient } from "@/lib/supabase/server";
import { getFeaturedFilm } from "@/lib/supabase/films";
import { getPublicFeaturedGallery } from "@/lib/supabase/public-gallery";

export default async function HomeGalleryFeature() {
  type GalleryPhoto = Awaited<
    ReturnType<typeof getPublicFeaturedGallery>
  >[number];

  type FeaturedFilm = Awaited<ReturnType<typeof getFeaturedFilm>>;

  let featuredPhoto: GalleryPhoto | null = null;
  let featuredFilm: FeaturedFilm = null;

  try {
    const client = await createClient();

    const [galleryResult, filmResult] = await Promise.allSettled([
      getPublicFeaturedGallery(),
      getFeaturedFilm(client),
    ]);

    if (galleryResult.status === "fulfilled") {
      featuredPhoto = galleryResult.value[0] ?? null;
    }

    if (filmResult.status === "fulfilled") {
      featuredFilm = filmResult.value;
    }
  } catch {
    // Keep the homepage available if content cannot be loaded.
  }

  const videoEmbedUrl = featuredFilm
    ? `https://www.youtube-nocookie.com/embed/${featuredFilm.youtubeVideoId}?autoplay=1&mute=1&controls=1&loop=1&playlist=${featuredFilm.youtubeVideoId}&playsinline=1&rel=0&modestbranding=1`
    : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative isolate overflow-hidden bg-[#e9e0d5] px-5 py-20 text-[#1d1a17] sm:px-8 sm:py-24 lg:px-12 lg:py-32"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[var(--accent)]/[0.07] blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-[var(--accent)]/[0.05] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">

        {/* Editorial heading */}
        <div className="mb-12 grid gap-8 border-b border-[#1d1a17]/15 pb-9 md:mb-16 md:grid-cols-12 md:items-end lg:pb-12">

          <div className="md:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[var(--accent)]" />
              <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-[var(--accent)]">
                The Art of Visual Storytelling
              </span>
            </div>

            <h2
              id="gallery-heading"
              className="max-w-3xl font-serif text-4xl leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Not just photographs.
              <br />
              <span className="italic text-[var(--accent)]">
                Stories that stay.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 md:col-span-4 md:items-end md:text-right">
            <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
              A collection of fleeting moments, honest emotions and
              beautiful stories captured through our lens.
            </p>

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 border-b border-[var(--accent)]/50 pb-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--accent)] transition-colors hover:border-[#398231] hover:text-[#398231]"
            >
              Explore the portfolio
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Main exhibition */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-10">

          {/* Featured film */}
          <div className="flex flex-col lg:col-span-7">

            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Film
                  size={17}
                  strokeWidth={1.4}
                  className="text-[var(--accent)]"
                />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.28em] text-[var(--accent)]">
                    In motion
                  </p>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl">
                    {featuredFilm?.title || "Stories in motion"}
                  </h3>
                </div>
              </div>

              <Link
                href="/films"
                aria-label="Explore all films"
                className="group inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[var(--accent)] transition-colors hover:text-[#398231]"
              >
                All films
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="group relative aspect-video overflow-hidden border border-[#1d1a17]/10 bg-[#f5eee8] shadow-[0_18px_48px_rgba(29,26,23,0.08)] lg:flex-1 lg:aspect-auto lg:min-h-[430px]">

              {videoEmbedUrl ? (
                <iframe
                  src={videoEmbedUrl}
                  title={featuredFilm?.title || "FotoIndia featured film"}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; encrypted-media; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#f5eee8] text-center">
                  <Film
                    size={32}
                    strokeWidth={1}
                    className="mb-5 text-[var(--accent)]"
                  />
                  <p className="font-serif text-3xl italic text-[#1d1a17]">
                    Cinema in motion
                  </p>
                  <p className="mt-3 text-xs text-[var(--muted)]">
                    Select a published featured film in Admin.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#1d1a17]/15 pt-4">
              <span className="text-[9px] uppercase tracking-[0.24em] text-[var(--muted)]">
                Photography & Films
              </span>
              <span className="font-serif text-sm italic text-[var(--accent)]">
                Every frame has a feeling.
              </span>
            </div>
          </div>

          {/* Featured photograph */}
          <div className="flex flex-col lg:col-span-5">

            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ImageIcon
                  size={17}
                  strokeWidth={1.4}
                  className="text-[var(--accent)]"
                />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.28em] text-[var(--accent)]">
                    In a still
                  </p>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl">
                    A moment, forever.
                  </h3>
                </div>
              </div>

              {featuredPhoto?.category && (
                <span className="text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
                  {featuredPhoto.category}
                </span>
              )}
            </div>

            <div className="group relative min-h-[350px] flex-1 overflow-hidden border border-[#1d1a17]/10 bg-[#f5eee8] shadow-[0_18px_48px_rgba(29,26,23,0.08)] sm:min-h-[430px]">

              {featuredPhoto?.image ? (
                <PublicServiceImage
                  src={featuredPhoto.image}
                  alt={featuredPhoto.alt || featuredPhoto.title}
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  layout="fill"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="font-serif text-xl italic text-[var(--muted)]">
                    Featured photography coming soon
                  </p>
                </div>
              )}

              {featuredPhoto?.image && (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1d1a17]/85 via-transparent to-[#1d1a17]/10" />
              )}

              <div className={`absolute inset-x-0 bottom-0 p-6 sm:p-8 ${featuredPhoto?.image ? "text-[#f5eee8]" : "text-[#1d1a17]"}`}>
                <p className={`mb-3 text-[9px] uppercase tracking-[0.3em] ${featuredPhoto?.image ? "text-[#e9e0d5]" : "text-[var(--accent)]"}`}>
                  A photograph by FotoIndia
                </p>

                <h4 className="max-w-sm font-serif text-2xl leading-snug sm:text-3xl">
                  {featuredPhoto?.title || "A moment, forever."}
                </h4>

                <Link
                  href="/portfolio"
                  className={`pointer-events-auto mt-5 inline-flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.22em] transition-colors ${featuredPhoto?.image ? "text-white/90 hover:text-[#e9e0d5]" : "text-[var(--accent)] hover:text-[#398231]"}`}
                >
                  View the collection
                  <ArrowRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <span className={`pointer-events-none absolute right-5 top-5 font-serif text-xs italic tracking-widest ${featuredPhoto?.image ? "text-white/75" : "text-[var(--muted)]"}`}>
                FotoIndia · 01
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#1d1a17]/15 pt-4">
              <span className="text-[9px] uppercase tracking-[0.24em] text-[var(--muted)]">
                The art of a still moment
              </span>
              <span className="font-serif text-sm italic text-[var(--accent)]">
                Made to remember.
              </span>
            </div>
          </div>
        </div>

        {/* Closing editorial CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-7 border-t border-[#1d1a17]/15 pt-9 sm:mt-20 sm:flex-row sm:items-center">

          <div>
            <p className="mb-2 text-[9px] uppercase tracking-[0.3em] text-[var(--accent)]">
              Your story deserves to be remembered
            </p>
            <p className="font-serif text-2xl italic text-[#1d1a17] sm:text-3xl">
              Let&apos;s create something meaningful.
            </p>
          </div>

          <Link
            href="/booking"
            className="group inline-flex min-h-12 items-center gap-4 border border-[var(--accent)]/50 px-6 py-3 text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--accent)] transition-all duration-300 hover:border-[#398231] hover:bg-[#398231] hover:text-white"
          >
            Start your story
            <ArrowUpRight
              size={15}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

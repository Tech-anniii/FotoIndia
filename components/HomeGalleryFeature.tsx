import Link from "next/link";

import { PublicServiceImage } from "@/components/PublicServiceImage";
import { createClient } from "@/lib/supabase/server";
import { getFeaturedFilm } from "@/lib/supabase/films";
import { getPublicFeaturedGallery } from "@/lib/supabase/public-gallery";

export default async function HomeGalleryFeature() {
  type GalleryPhoto = Awaited<ReturnType<typeof getPublicFeaturedGallery>>[number];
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
      featuredPhoto =
        galleryResult.value[0] ?? null;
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
      className="gallery-showcase relative isolate overflow-hidden bg-[#17120f] px-5 py-24 text-[#f4eee6] sm:px-8 md:py-32 lg:px-12"
    >
      {/* Background atmosphere */}
      <div className="gallery-glow gallery-glow-one" />
      <div className="gallery-glow gallery-glow-two" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        {/* Editorial heading */}
        <div className="gallery-heading mb-16 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_330px] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#c5a27e]" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#c5a27e]">
                Foto India — Visual Stories
              </p>
            </div>

            <h2 className="font-serif text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.85] tracking-[-0.065em]">
              Moments
              <br />
              <span className="gallery-outline-text italic">become</span>{" "}
              <span className="italic text-[#c5a27e]">timeless.</span>
            </h2>
          </div>

          <div className="lg:pb-3">
            <p className="max-w-sm text-sm leading-7 text-white/55">
              Some moments deserve more than a photograph. They deserve to be
              felt, remembered and experienced all over again.
            </p>

            <Link
              href="/portfolio"
              className="gallery-text-link mt-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#d8b994]"
            >
              Discover our work
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* Cinematic composition */}
        <div className="grid items-center gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">
          {/* Featured photograph */}
          <div className="gallery-photo-wrap relative mx-auto w-full max-w-[510px] lg:mx-0">
            <div className="gallery-photo-card relative">
              <div className="gallery-photo-inner relative aspect-[4/5] overflow-hidden rounded-[4px] border border-white/15 bg-[#30251d] p-2">
                <div className="relative h-full w-full overflow-hidden">
                  {featuredPhoto?.image ? (
                    <PublicServiceImage
                      src={featuredPhoto.image}
                      alt={featuredPhoto.alt || featuredPhoto.title}
                      sizes="(max-width: 1024px) 90vw, 42vw"
                      layout="intrinsic"
                      width={1200}
                      height={1500}
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-white/50">
                      Featured photography coming soon
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-white/5" />

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="text-[9px] uppercase tracking-[0.35em] text-white/65">
                      The Art of Photography
                    </p>

                    <h3 className="mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">
                      {featuredPhoto?.title || "A moment, forever."}
                    </h3>

                    {featuredPhoto?.category && (
                      <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#d8b994]">
                        {featuredPhoto.category}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating editorial label */}
            <div className="gallery-floating-label absolute -right-3 top-10 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-[#c5a27e]/50 bg-[#282019]/90 text-center shadow-2xl backdrop-blur-md sm:-right-8 sm:h-32 sm:w-32">
              <div>
                <span className="block font-serif text-3xl italic text-[#d8b994]">
                  01
                </span>
                <span className="mt-1 block text-[8px] uppercase tracking-[0.2em] text-white/65">
                  Captured
                  <br />
                  moments
                </span>
              </div>
            </div>

            <span className="absolute -bottom-8 -left-2 -z-10 h-3/4 w-3/4 border border-[#c5a27e]/20 sm:-left-7" />
          </div>

          {/* Featured film */}
          <div className="gallery-film-wrap relative min-w-0">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[9px] uppercase tracking-[0.35em] text-[#c5a27e]">
                  Beyond the still frame
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl">
                  {featuredFilm?.title || "Stories in motion"}
                </h3>
              </div>

              <span className="hidden text-[9px] uppercase tracking-[0.25em] text-white/35 sm:block">
                Featured Film / 01
              </span>
            </div>

            <div className="gallery-video-shell relative rounded-[5px] border border-[#c5a27e]/35 bg-gradient-to-br from-[#57412e] via-[#2b211a] to-[#17120f] p-2 sm:p-3">
              <div className="gallery-video-frame relative aspect-video overflow-hidden bg-black">
                {videoEmbedUrl ? (
                  <iframe
                    src={videoEmbedUrl}
                    title={featuredFilm?.title || "Foto India featured film"}
                    className="absolute inset-0 h-full w-full"
                    allow="autoplay; encrypted-media; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-serif text-5xl italic text-[#c5a27e]">
                      Film
                    </span>
                    <p className="mt-3 text-xs text-white/45">
                      Select a published featured film in Admin.
                    </p>
                  </div>
                )}
              </div>

              <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-2/3 w-2/3 border-b border-r border-[#c5a27e]/35" />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="max-w-xs text-xs leading-6 text-white/45">
                Every emotion. Every detail. Every story, brought to life.
              </p>

              <Link
                href="/films"
                className="gallery-text-link shrink-0 text-[10px] uppercase tracking-[0.2em] text-[#d8b994]"
              >
                View all films ↗
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom signature */}
        <div className="mt-24 flex flex-col items-center gap-5 border-t border-white/10 pt-8 text-center sm:mt-32">
          <p className="font-serif text-2xl italic text-white/65 sm:text-3xl">
            Your story, beautifully told.
          </p>
          <Link
            href="/booking"
            className="gallery-booking-link rounded-full border border-[#c5a27e]/60 px-8 py-4 text-[10px] uppercase tracking-[0.25em] text-[#e2c6a5]"
          >
            Let’s create something timeless
          </Link>
        </div>
      </div>
    </section>
  );
}

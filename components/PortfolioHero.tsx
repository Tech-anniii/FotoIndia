
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getFeaturedFilm } from "@/lib/supabase/films";

export default async function PortfolioHero() {
  let featuredFilm = null;

  try {
    const client = await createClient();
    featuredFilm = await getFeaturedFilm(client);
  } catch {
    // Keep the hero available if Supabase is temporarily unavailable.
  }

  const videoId = featuredFilm?.youtubeVideoId;

  const videoUrl = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&rel=0&playsinline=1&cc_load_policy=0&iv_load_policy=3&disablekb=1&fs=0`
    : null;

  return (
    <section className="portfolio-experience relative isolate flex min-h-[560px] w-full flex-col overflow-hidden bg-[#ceac96] text-[#f4eee6] sm:min-h-[600px] lg:min-h-[660px]">
      {/* Background video */}
      <div className="portfolio-video-background absolute inset-0 z-0 overflow-hidden">
        {videoUrl ? (
          <iframe
            src={videoUrl}
            title="FotoIndia cinematic portfolio background"
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="eager"
            tabIndex={-1}
            aria-hidden="true"
            className="portfolio-background-iframe pointer-events-none absolute left-1/2 top-1/2 border-0"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#73513e_0%,#211914_70%)]" />
        )}
      </div>

      {/* Dark cinematic overlay */}
      <div
        aria-hidden="true"
        className="portfolio-video-overlay absolute inset-0 z-[1]"
      />

      <div aria-hidden="true" className="portfolio-noise" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[560px] w-full max-w-[1600px] flex-1 flex-col justify-between px-5 pb-7 pt-28 sm:min-h-[600px] sm:px-8 sm:pb-8 sm:pt-32 lg:min-h-[660px] lg:px-16 lg:pt-36">
        <div className="portfolio-enter flex items-center gap-3">
          <span className="h-px w-10 bg-[#d5b99a]" />
          <p className="text-[9px] uppercase tracking-[0.32em] text-[#f0d3b5] sm:text-[10px]">
            FotoIndia — Photography & Films
          </p>
        </div>

        <div className="portfolio-copy relative z-10 my-auto max-w-5xl py-14">
          <p className="mb-5 text-[9px] uppercase tracking-[0.28em] text-white/75 sm:text-[10px]">
            A visual archive of beautiful beginnings
          </p>

          <h1 className="portfolio-display-title font-serif text-[clamp(4rem,10vw,8.5rem)] leading-[0.82] tracking-[-0.075em]">
            <span className="block">The</span>
            <span className="portfolio-title-accent block italic">
              Portfolio.
            </span>
          </h1>

          <div className="mt-7 flex max-w-xl gap-5 sm:mt-9">
            <span className="mt-1 hidden h-14 w-px shrink-0 bg-[#d5b99a]/80 sm:block" />

            <p className="max-w-md text-xs leading-7 text-white/85 sm:text-sm sm:leading-8">
              Every celebration has its own rhythm. Every photograph holds a
              feeling. Explore the weddings, people and moments we have had
              the privilege to preserve.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link
              href="#collections"
              className="portfolio-explore-link group inline-flex min-h-11 items-center gap-5 rounded-full bg-[#c7a27e] px-7 text-[9px] uppercase tracking-[0.2em] text-[#211914] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e0c4a5]"
            >
              Explore the collection
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>

            <span className="text-[9px] uppercase tracking-[0.2em] text-white/75">
              Bengaluru · India
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-white/25 pt-5">
          <p className="text-[8px] uppercase tracking-[0.2em] text-white/70 sm:text-[9px]">
            Weddings · Pre-weddings · Celebrations
          </p>

          <Link
            href="#collections"
            className="group flex shrink-0 items-center gap-3 text-[8px] uppercase tracking-[0.2em] text-white/75 transition hover:text-[#f0d3b5] sm:text-[9px]"
          >
            Scroll to explore
            <span className="portfolio-scroll-indicator text-base">↓</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

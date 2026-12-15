import Link from "next/link";

import { PublicServiceImage } from "@/components/PublicServiceImage";
import { createClient } from "@/lib/supabase/server";
import { getGallery } from "@/lib/supabase/gallery";

export default async function PortfolioHero() {
  let featuredPhoto: Awaited<ReturnType<typeof getGallery>>[number] | null =
    null;

  try {
    const client = await createClient();
    const gallery = await getGallery(client);

    featuredPhoto = gallery.find((item) => item.featured && item.image) ?? null;
  } catch {
    // Keep the portfolio hero available if Supabase is temporarily unavailable.
  }

  return (
    <section className="portfolio-hero relative isolate min-h-[760px] overflow-hidden bg-[#211914] text-[#f4eee6] sm:min-h-[850px] lg:min-h-[900px]">
      {/* Background atmosphere */}
      <div className="portfolio-hero-glow portfolio-hero-glow-one" />
      <div className="portfolio-hero-glow portfolio-hero-glow-two" />
      <div className="portfolio-hero-grain" />

      <div className="relative z-10 mx-auto flex min-h-[760px] max-w-[1600px] flex-col px-5 pb-12 pt-32 sm:min-h-[850px] sm:px-8 sm:pt-36 lg:min-h-[900px] lg:px-16 lg:pt-40">
        {/* Intro label */}
        <div className="portfolio-hero-intro flex items-center gap-3">
          <span className="h-px w-9 bg-[#c7a27e]" />
          <p className="text-[9px] uppercase tracking-[0.35em] text-[#c7a27e] sm:text-[10px]">
            FotoIndia Photography & Films
          </p>
        </div>

        {/* Main composition */}
        <div className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-10">
          {/* Typography */}
          <div className="portfolio-hero-copy relative z-20">
            <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-white/45 sm:text-xs">
              A collection of stories, emotions & memories
            </p>

            <h1 className="portfolio-hero-title font-serif text-[clamp(4.2rem,12vw,10.5rem)] leading-[0.77] tracking-[-0.075em]">
              <span className="block">PORT</span>
              <span className="portfolio-title-second block italic">FOLIO</span>
            </h1>

            <div className="mt-9 flex max-w-lg flex-col gap-6 sm:mt-12 sm:flex-row sm:items-start sm:gap-8">
              <span className="hidden h-14 w-px bg-[#c7a27e]/70 sm:block" />

              <p className="max-w-sm text-sm leading-7 text-white/60 sm:text-[15px]">
                A visual journey through the moments that matter. From
                heartfelt celebrations to beautiful beginnings, every frame
                holds a story worth remembering.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5 sm:mt-11">
              <Link
                href="#collections"
                className="portfolio-hero-cta group inline-flex min-h-12 items-center gap-5 rounded-full bg-[#c7a27e] px-7 text-[10px] uppercase tracking-[0.2em] text-[#211914] transition duration-300 hover:-translate-y-1 hover:bg-[#e0c4a5]"
              >
                Explore the stories
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                Bengaluru · India
              </span>
            </div>
          </div>

          {/* 3D photograph composition */}
          <div className="portfolio-hero-visual relative mx-auto w-full max-w-[570px] lg:mx-0 lg:ml-auto">
            <div className="portfolio-orbit portfolio-orbit-one" />
            <div className="portfolio-orbit portfolio-orbit-two" />

            {/* Back decorative frame */}
            <div className="portfolio-back-frame absolute left-[7%] top-[9%] h-[75%] w-[75%] border border-[#c7a27e]/30" />

            {/* Main photo frame */}
            <div className="portfolio-main-frame relative z-10 mx-auto w-[82%] rotate-[-4deg]">
              <div className="relative aspect-[4/5] overflow-hidden border border-[#d5b99a]/45 bg-[#33271e] p-2 shadow-[0_35px_100px_rgba(0,0,0,0.55)] sm:p-3">
                <div className="relative h-full w-full overflow-hidden bg-[#4a3829]">
                  {featuredPhoto?.image ? (
                    <PublicServiceImage
                      src={featuredPhoto.image}
                      alt={featuredPhoto.alt || featuredPhoto.title}
                      sizes="(max-width: 1024px) 80vw, 40vw"
                      layout="intrinsic"
                      width={1200}
                      height={1500}
                      className="h-full w-full object-cover transition-transform duration-[1500ms] hover:scale-105"
                    />
                  ) : (
                    <div className="portfolio-placeholder relative flex h-full flex-col items-center justify-center overflow-hidden text-center">
                      <span className="portfolio-placeholder-ring absolute h-[75%] w-[75%] rounded-full border border-[#c7a27e]/20" />
                      <span className="portfolio-placeholder-ring portfolio-placeholder-ring-two absolute h-[55%] w-[55%] rounded-full border border-[#c7a27e]/15" />

                      <span className="relative font-serif text-7xl italic text-[#c7a27e]/80 sm:text-8xl">
                        F.
                      </span>
                      <p className="relative mt-4 text-[8px] uppercase tracking-[0.3em] text-white/45">
                        Your story begins here
                      </p>
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/5" />
                </div>
              </div>
            </div>

            {/* Floating number */}
            <div className="portfolio-floating-number absolute -right-1 top-[4%] z-20 flex h-[76px] w-[76px] items-center justify-center rounded-full border border-[#c7a27e]/50 bg-[#2b211a]/90 shadow-xl backdrop-blur-md sm:-right-2 sm:h-[100px] sm:w-[100px]">
              <div className="text-center">
                <span className="block font-serif text-3xl italic text-[#d5b99a] sm:text-4xl">
                  01
                </span>
                <span className="text-[7px] uppercase tracking-[0.2em] text-white/55">
                  The collection
                </span>
              </div>
            </div>

            {/* Bottom floating caption */}
            <div className="portfolio-floating-caption absolute -bottom-5 left-0 z-20 border border-white/10 bg-[#2b211a]/90 px-5 py-4 shadow-2xl backdrop-blur-md sm:-left-5">
              <p className="text-[8px] uppercase tracking-[0.25em] text-[#c7a27e]">
                The art of remembering
              </p>
              <p className="mt-1 font-serif text-lg italic text-white/85">
                Moments. Made timeless.
              </p>
            </div>

            {/* Decorative corner */}
            <span className="absolute -bottom-9 -right-2 -z-10 h-1/3 w-1/3 border-b border-r border-[#c7a27e]/30 sm:-right-7" />
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="portfolio-hero-footer flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-[8px] uppercase tracking-[0.25em] text-white/35 sm:text-[9px]">
            Weddings · Pre-weddings · Celebrations
          </p>

          <Link
            href="#collections"
            className="group flex items-center gap-3 text-[8px] uppercase tracking-[0.2em] text-white/50 transition hover:text-[#d5b99a] sm:text-[9px]"
          >
            Scroll to explore
            <span className="portfolio-scroll-arrow text-base">↓</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

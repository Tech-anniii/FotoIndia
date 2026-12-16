import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import { createClient } from "@/lib/supabase/server";
import { getFeaturedServiceHeroFilm } from "@/lib/supabase/films";

type ServicePageHeroProps = {
  title: string;
  description: string;
  introduction: string;
  image: string;
  alt: string;
  bookingHref: string;
};

export default async function ServicePageHero({
  title,
  description,
  introduction,
  image,
  alt,
  bookingHref,
}: ServicePageHeroProps) {
  let videoId: string | null = null;

  try {
    const supabase = await createClient();
    const featuredFilm = await getFeaturedServiceHeroFilm(supabase);
    videoId = featuredFilm?.youtubeVideoId ?? null;
  } catch {
    console.error("Unable to load Service Page Hero film.");
  }

  const videoUrl = videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&rel=0&playsinline=1&cc_load_policy=0&iv_load_policy=3&disablekb=1&fs=0`
    : null;

  return (
    <section className="relative isolate overflow-hidden bg-[#f1e9e1] px-5 pb-12 pt-28 text-[#392b24] sm:px-8 sm:pt-36 lg:px-12 lg:pb-16">
      <div className="pointer-events-none absolute -right-28 top-24 -z-10 h-72 w-72 rounded-full bg-[#d9c8b7]/35 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl">
        <div className="grid min-w-0 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
          <div className="min-w-0">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 shrink-0 bg-[#987658]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#8a6d54]">
                FotoIndia / Photography & Films
              </p>
            </div>

            <h1 className="serif max-w-5xl break-words text-[clamp(3rem,7.5vw,7.2rem)] leading-[0.98] tracking-[-0.045em]">
              {title}
              <span className="text-[#a27d5e]">.</span>
            </h1>
          </div>

          <div className="min-w-0 lg:justify-self-end lg:pb-2">
            <p className="max-w-xl text-base leading-8 text-[#75665b] sm:text-lg">
              {description}
            </p>

            <p className="mt-5 max-w-lg border-l border-[#987658]/50 pl-5 text-sm leading-7 text-[#8a7564]">
              {introduction}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href={bookingHref}
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#392b24] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#fffaf5] transition-colors duration-300 hover:bg-[#594333]"
              >
                Book a session
                <ArrowUpRight size={15} />
              </Link>

              <a
                href="#service-portfolio"
                className="inline-flex min-h-12 items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#715b49] transition-colors hover:text-[#392b24]"
              >
                Explore our work
                <ArrowDown size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-14 min-w-0 sm:mt-20 lg:mt-24">
          <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-[#392b24] sm:aspect-[16/9] lg:aspect-[16/7.5]">
            {videoUrl ? (
              <iframe
                src={videoUrl}
                title="FotoIndia featured photography film"
                aria-hidden="true"
                tabIndex={-1}
                loading="eager"
                allow="autoplay; encrypted-media"
                referrerPolicy="strict-origin-when-cross-origin"
                className="service-hero-background-iframe pointer-events-none absolute left-1/2 top-1/2"
              />
            ) : image ? (
              <PublicServiceImage
                src={image}
                alt={alt || `${title} by FotoIndia`}
                sizes="(max-width: 639px) 100vw, (max-width: 1279px) 100vw, 1280px"
                priority
                className="object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <p className="text-sm text-white/70">
                  Service image coming soon
                </p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/10" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-5 p-5 text-white sm:flex-row sm:items-end sm:p-8 lg:p-10">
              <div className="min-w-0">
                <p className="text-[9px] uppercase tracking-[0.28em] text-white/75 sm:text-[10px]">
                  FotoIndia · Bengaluru
                </p>
                <p className="serif mt-2 max-w-2xl break-words text-2xl leading-tight sm:text-3xl lg:text-4xl">
                  Every frame, a feeling.
                </p>
              </div>

              <p className="shrink-0 text-[9px] uppercase tracking-[0.2em] text-white/75 sm:text-[10px]">
                Photography / Videography
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#392b24]/15 pb-5">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#8a6d54] sm:text-[10px]">
              Crafted around your moments
            </span>

            <span className="text-[9px] uppercase tracking-[0.2em] text-[#8a6d54] sm:text-[10px]">
              Vijayanagar · Bengaluru
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

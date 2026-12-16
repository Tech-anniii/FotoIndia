
import { PublicServiceImage } from "@/components/PublicServiceImage";
import HeroCarouselClient from "@/components/HeroCarouselClient";
import { getPublicHomepageHeroSlides } from "@/lib/supabase/public-homepage-hero";

export default async function FeaturedHeroCarousel() {
  let slides;

  try {
    slides = await getPublicHomepageHeroSlides();
  } catch {
    return null;
  }

  if (!slides.length) return null;

  return (
    <HeroCarouselClient slideCount={slides.length}>
      {slides.map((item, index) => (
        <article
          key={item.id}
          className="relative h-full w-full overflow-hidden rounded-xl border border-white/20 bg-[#e9e0d5] shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
        >
          <PublicServiceImage
            src={item.imageUrl}
            alt={item.alt}
            layout="fill"
            sizes="(max-width: 640px) 62vw, (max-width: 1024px) 34vw, 360px"
            priority={index < 3}
            className="object-contain object-center"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/5" />

          <div className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-md sm:bottom-4 sm:left-4 sm:text-[10px]">
            FotoIndia
          </div>
        </article>
      ))}
    </HeroCarouselClient>
  );
}

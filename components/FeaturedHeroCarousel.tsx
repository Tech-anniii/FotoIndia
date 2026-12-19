
import { PublicServiceImage } from "@/components/PublicServiceImage";
import HeroCarouselClient from "@/components/HeroCarouselClient";
import { getPublicHomepageHeroSlides } from "@/lib/supabase/public-homepage-hero";

export default async function FeaturedHeroCarousel() {
  let slides;

  try {
    slides = await getPublicHomepageHeroSlides();
  } catch (error) {
    if (
      error instanceof Error &&
      "digest" in error &&
      error.digest === "DYNAMIC_SERVER_USAGE"
    ) {
      throw error;
    }

    console.error("Unable to load the public homepage hero carousel.", {
      message: error instanceof Error ? error.message : "Unknown error",
    });
    return null;
  }

  if (!slides.length) return null;

  return (
    <HeroCarouselClient slideCount={slides.length}>
      {slides.map((item, index) => (
        <article
          key={item.id}
          className="relative h-full w-full overflow-hidden rounded-xl border border-[#2b211c]/12 bg-[#2b211c]/5 shadow-lg shadow-[#2b211c]/10 transition-all duration-300 hover:shadow-[#2b211c]/20 sm:rounded-2xl"
        >
          <PublicServiceImage
            src={item.imageUrl}
            alt={item.alt}
            layout="fill"
            sizes="(max-width: 640px) 66vw, (max-width: 1024px) 340px, 370px"
            priority={index === 0}
            className="object-contain object-center"
          />

        </article>
      ))}
    </HeroCarouselClient>
  );
}

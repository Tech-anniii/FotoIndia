
import { getGallery } from "@/lib/supabase/gallery";
import { createClient } from "@/lib/supabase/server";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import HeroCarouselClient from "@/components/HeroCarouselClient";

export default async function FeaturedHeroCarousel() {
  let gallery;

  try {
    const client = await createClient();
    gallery = await getGallery(client);
  } catch {
    return null;
  }

  const featuredImages = gallery.filter(
    (item) => item.featured && item.image
  );

  if (!featuredImages.length) return null;

  return (
    <HeroCarouselClient slideCount={featuredImages.length}>
      {featuredImages.map((item) => (
        <div
          key={item.id}
          className="relative h-full w-full shrink-0 snap-start"
        >
          <PublicServiceImage
            src={item.image}
            alt={item.alt}
            layout="fill"
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}
    </HeroCarouselClient>
  );
}

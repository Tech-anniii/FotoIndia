
import { getPublicFeaturedGallery } from "@/lib/supabase/public-gallery";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import HeroCarouselClient from "@/components/HeroCarouselClient";

export default async function FeaturedHeroCarousel() {
  let gallery;

  try {
    gallery = await getPublicFeaturedGallery();
  } catch {
    return null;
  }

  const featuredImages = gallery.filter((item) => item.image);

  if (!featuredImages.length) return null;

  // Each frame displays three consecutive photographs.
  // The carousel advances one photograph at a time.
  const frames = featuredImages.map((_, index) => {
    const frameImages = featuredImages.slice(index, index + 3);

    if (frameImages.length < 3 && featuredImages.length >= 3) {
      frameImages.push(
        ...featuredImages.slice(0, 3 - frameImages.length)
      );
    }

    return frameImages;
  });

  return (
    <HeroCarouselClient slideCount={frames.length}>
      {frames.map((frame, frameIndex) => (
        <div
          key={`frame-${frameIndex}`}
          className="flex h-full w-full shrink-0 snap-start items-center justify-center gap-3 px-1 sm:gap-6 sm:px-4 md:gap-8"
        >
          {frame.map((item, imageIndex) => {
            const isCenter = imageIndex === 1;

            return (
              <div
                key={`${frameIndex}-${item.id}-${imageIndex}`}
                className={`
                  relative min-w-0 flex-1 overflow-hidden rounded-xl
                  shadow-[0_18px_45px_rgba(57,43,36,0.16)]
                  transition-transform duration-700
                  sm:rounded-2xl
                  ${
                    isCenter
                      ? "h-[94%] flex-[1.15] z-10"
                      : "h-[76%] translate-y-5 sm:translate-y-7"
                  }
                `}
              >
                <PublicServiceImage
                  src={item.image}
                  alt={item.alt}
                  layout="fill"
                  sizes="(max-width: 768px) 33vw, 32vw"
                  priority={frameIndex === 0}
                  className="object-cover object-center"
                />
              </div>
            );
          })}
        </div>
      ))}
    </HeroCarouselClient>
  );
}

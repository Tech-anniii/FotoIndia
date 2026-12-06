
import {
  getGallery,
  getGalleryByService,
} from "@/lib/supabase/gallery";
import { createClient } from "@/lib/supabase/server";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import GalleryCarouselClient from "@/components/GalleryCarouselClient";

type Props = {
  category?: string;
  serviceId?: string;
  featuredOnly?: boolean;
};

export default async function GalleryCarousel({
  category,
  serviceId,
  featuredOnly = false,
}: Props) {
  let gallery: Awaited<ReturnType<typeof getGallery>>;

  try {
    const client = await createClient();

    gallery = serviceId
      ? await getGalleryByService(client, serviceId)
      : await getGallery(client);
  } catch {
    return (
      <div className="py-16 text-center">
        <p className="text-black/60">
          Gallery is temporarily unavailable.
        </p>
      </div>
    );
  }

  if (category) {
    gallery = gallery.filter((item) => item.category === category);
  }

  if (featuredOnly) {
    gallery = gallery.filter((item) => item.featured);
  }

  if (!gallery.length) {
    return (
      <div className="py-16 text-center">
        <p className="text-black/60">
          No photography work available yet.
        </p>
      </div>
    );
  }

  return (
    <GalleryCarouselClient>
      {gallery.map((item) => (
        <article
          key={item.id}
          className="group w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl bg-white sm:w-[48%] lg:w-[calc((100%-3.75rem)/4)]"
        >
          <div className="overflow-hidden bg-[#e7e0d6]">
            {item.image ? (
              <PublicServiceImage
                src={item.image}
                alt={item.alt}
                sizes="(max-width: 639px) 82vw, (max-width: 1023px) 48vw, 25vw"
                layout="intrinsic"
                width={1200}
                height={800}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center text-sm text-black/60">
                Image coming soon
              </div>
            )}
          </div>

          <div className="p-4">
            <h3 className="break-words font-medium">
              {item.title}
            </h3>

            <p className="mt-1 text-xs uppercase tracking-wider text-black/60">
              {item.category}
            </p>
          </div>
        </article>
      ))}
    </GalleryCarouselClient>
  );
}

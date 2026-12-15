
import { getGallery, getGalleryByService } from "@/lib/supabase/gallery";
import { createClient } from "@/lib/supabase/server";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

type Props = {
  category?: string;
  serviceId?: string;
  featuredOnly?: boolean;
  linkToStory?: boolean;
};

export default async function GalleryGrid({
  category,
  serviceId,
  featuredOnly = false,
  linkToStory = false,
}: Props) {
  let gallery;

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
    <ScrollReveal className="gallery-scroll-reveal">
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {gallery.map((item, index) => (
          <article
            key={item.id}
            data-scroll-reveal
            style={
              {
                "--reveal-delay": `${(index % 6) * 90}ms`,
              } as React.CSSProperties
            }
            className="group mb-4 break-inside-avoid overflow-hidden bg-transparent"
          >
            <div className="overflow-hidden bg-[#e7e0d6]">
              {item.image ? (
                <PublicServiceImage
                  src={item.image}
                  alt={item.alt}
                  sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc((100vw - 5.25rem) / 2), (max-width: 1375px) calc((100vw - 8.5rem) / 3), 414px"
                  layout="intrinsic"
                  width={1200}
                  height={800}
                  className="h-auto w-full object-cover transition duration-700 group-hover:scale-[1.025]"
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center text-sm text-black/60">
                  Image coming soon
                </div>
              )}
            </div>

            <div className="py-3">
              <h3 className="serif break-words text-xl">
                {item.title}
              </h3>

              <p className="mt-1 text-[10px] uppercase tracking-[.2em] text-black/55">
                {item.category}
              </p>

              {linkToStory && (
                <Link
                  href={`/portfolio/${item.id}`}
                  className="mt-3 inline-flex min-h-10 items-center text-[10px] uppercase tracking-[.18em] underline underline-offset-4"
                >
                  View photograph
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </ScrollReveal>
  );
}

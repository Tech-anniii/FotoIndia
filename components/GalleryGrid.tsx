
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
      <div className="w-full min-w-0 py-20 text-center">
        <p className="text-sm text-[#6e6258]">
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
      <div className="w-full min-w-0 py-20 text-center">
        <p className="serif text-2xl text-[#302820]">
          The story is still unfolding.
        </p>
        <p className="mt-2 text-sm text-[#756b60]">
          No photography work available yet.
        </p>
      </div>
    );
  }

  return (
    <ScrollReveal className="gallery-scroll-reveal w-full min-w-0">
      <div className="columns-1 gap-x-5 sm:columns-2 lg:columns-3">
        {gallery.map((item, index) => (
          <article
            key={item.id}
            data-scroll-reveal
            style={
              {
                "--reveal-delay": `${(index % 6) * 90}ms`,
              } as React.CSSProperties
            }
            className="group mb-7 w-full min-w-0 break-inside-avoid"
          >
            <div className="relative w-full overflow-hidden bg-[#e9e0d5]">
              {item.image ? (
                <PublicServiceImage
                  src={item.image}
                  alt={item.alt}
                  sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc((100vw - 4rem) / 2), (max-width: 1375px) calc((100vw - 7rem) / 3), 414px"
                  layout="intrinsic"
                  width={1200}
                  height={800}
                  className="block h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center text-sm text-[#756b60]">
                  Image coming soon
                </div>
              )}
            </div>

            <div className="flex min-w-0 items-start justify-between gap-3 border-b border-[#302820]/10 py-4">
              <div className="min-w-0">
                <h3 className="serif break-words text-lg leading-snug text-[#302820] sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-2 break-words text-[9px] uppercase tracking-[0.2em] text-[#756b60]">
                  {item.category}
                </p>
              </div>

              {linkToStory && (
                <Link
                  href={`/portfolio/${item.id}`}
                  aria-label={`View photograph: ${item.title}`}
                  className="mt-1 inline-flex min-h-10 shrink-0 items-center text-[10px] uppercase tracking-[0.15em] text-[#302820] underline underline-offset-4 transition-opacity hover:opacity-50"
                >
                  View
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </ScrollReveal>
  );
}

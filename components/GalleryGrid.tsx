import { getGallery, getGalleryByService } from "@/lib/supabase/gallery";
import { createClient } from "@/lib/supabase/server";
import { PublicServiceImage } from "@/components/PublicServiceImage";

type Props = {
  category?: string;
  serviceId?: string;
  featuredOnly?: boolean;
};

export default async function GalleryGrid({ category, serviceId, featuredOnly = false }: Props) {
  let gallery;

  try {
    const client = await createClient();
    gallery = serviceId ? await getGalleryByService(client, serviceId) : await getGallery(client);
  } catch {
    return <div className="py-16 text-center"><p className="text-black/60">Gallery is temporarily unavailable.</p></div>;
  }

  if (category) gallery = gallery.filter((item) => item.category === category);
  if (featuredOnly) gallery = gallery.filter((item) => item.featured);
  if (!gallery.length) return <div className="py-16 text-center"><p className="text-black/60">No photography work available yet.</p></div>;

  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {gallery.map((item) => (
        <div
          key={item.id}
          className="mb-5 break-inside-avoid overflow-hidden rounded-2xl bg-white"
        >
          <div className="bg-[#e7e0d6]">
            {item.image ? (
              <PublicServiceImage
                src={item.image}
                alt={item.alt}
                sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc((100vw - 5.25rem) / 2), (max-width: 1375px) calc((100vw - 8.5rem) / 3), 414px"
                layout="intrinsic"
                width={1200}
                height={800}
                className="h-auto w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center text-sm text-black/60">
                Image coming soon
              </div>
            )}
          </div>
          <div className="p-4">
            <h3 className="break-words font-medium">{item.title}</h3>
            <p className="mt-1 text-xs uppercase tracking-wider text-black/60">
              {item.category}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

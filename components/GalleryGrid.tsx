import { getGallery, getGalleryByService } from "@/lib/supabase/gallery";
import { createClient } from "@/lib/supabase/server";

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
    return <div className="py-16 text-center"><p className="text-black/50">Gallery is temporarily unavailable.</p></div>;
  }

  if (category) gallery = gallery.filter((item) => item.category === category);
  if (featuredOnly) gallery = gallery.filter((item) => item.featured);
  if (!gallery.length) return <div className="py-16 text-center"><p className="text-black/50">No photography work available yet.</p></div>;

  return <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">{gallery.map((item) => <div key={item.id} className="mb-5 break-inside-avoid overflow-hidden rounded-2xl bg-white"><div className="bg-[#e7e0d6]">{item.image ? <img src={item.image} alt={item.alt} loading="lazy" className="h-auto w-full object-cover transition duration-500 hover:scale-[1.02]" /> : <div className="flex aspect-[4/3] items-center justify-center text-sm text-black/40">Image coming soon</div>}</div><div className="p-4"><h3 className="font-medium">{item.title}</h3><p className="mt-1 text-xs uppercase tracking-wider text-black/40">{item.category}</p></div></div>)}</div>;
}

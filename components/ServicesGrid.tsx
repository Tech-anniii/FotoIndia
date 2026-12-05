import Link from "next/link";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import { getServices } from "@/lib/supabase/services";
import { createClient } from "@/lib/supabase/server";
import { getServicePath } from "@/lib/service-slug";

export default async function ServicesGrid() {
  let services;

  try {
    services = await getServices(await createClient());
  } catch {
    return <EmptyState text="Services are temporarily unavailable." />;
  }

  if (!services.length) return <EmptyState text="No services available yet." />;

  const visibleServices = services.filter((service) =>
    getServicePath(service.slug),
  );
  const invalidCount = services.length - visibleServices.length;

  if (invalidCount > 0) {
    console.error("Omitting services with invalid slugs from public links.", {
      count: invalidCount,
    });
  }

  if (!visibleServices.length) {
    return <EmptyState text="Services are temporarily unavailable." />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {visibleServices.map((service) => {
        const href = getServicePath(service.slug);
        if (!href) return null;

        return (
          <Link
            key={service.id}
            href={href}
            className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#e7e0d6]">
              {service.image ? (
                <PublicServiceImage
                  src={service.image}
                  alt={service.alt}
                  sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc((100vw - 5.5rem) / 2), (max-width: 1375px) calc((100vw - 9rem) / 3), 411px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-black/60">
                  Image coming soon
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="break-words text-xl font-serif">{service.title}</h3>
              <p className="mt-3 break-words text-sm leading-6 text-black/60">
                {service.description}
              </p>
              <span className="mt-5 inline-block text-sm font-medium">
                Explore →
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="py-16 text-center"><p className="text-black/60">{text}</p></div>;
}

import { PublicServiceImage } from "@/components/PublicServiceImage";
import { ServiceTiltCard } from "@/components/ServiceTiltCard";
import { getFeaturedServices, getServices } from "@/lib/supabase/services";
import { createClient } from "@/lib/supabase/server";
import { getServicePath } from "@/lib/service-slug";

type ServicesGridProps = {
  featuredOnly?: boolean;
};

export default async function ServicesGrid({
  featuredOnly = false,
}: ServicesGridProps) {
  let services;

  try {
    const client = await createClient();

    services = featuredOnly
      ? await getFeaturedServices(client, 6)
      : await getServices(client);
  } catch {
    return <EmptyState text="Services are temporarily unavailable." />;
  }

  if (!services.length) {
    return (
      <EmptyState
        text={
          featuredOnly
            ? "Featured services will be available soon."
            : "No services available yet."
        }
      />
    );
  }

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
    <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
      {visibleServices.map((service, index) => {
        const href = getServicePath(service.slug);
        if (!href) return null;

        const imageSlot = service.image ? (
          <PublicServiceImage
            src={service.image}
            alt={service.alt}
            sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc((100vw - 5.5rem) / 2), (max-width: 1375px) calc((100vw - 9rem) / 3), 411px"
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#79695d]">
            Image coming soon
          </div>
        );

        return (
          <ServiceTiltCard
            key={service.id}
            href={href}
            title={service.title}
            description={service.description}
            index={index}
            imageSlot={imageSlot}
          />
        );
      })}
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-[#392b24]/10 bg-[#fffdf9]/60 py-16 text-center">
      <p className="text-sm tracking-wide text-[#79695d]">{text}</p>
    </div>
  );
}
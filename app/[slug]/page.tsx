import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import GalleryGrid from "@/components/GalleryGrid";
import { getServiceBySlug } from "@/lib/supabase/services";
import { createClient } from "@/lib/supabase/server";
import { isValidServiceSlug } from "@/lib/service-slug";
import ServicePageHero from "@/components/ServicePageHero";

import JsonLd from "@/components/JsonLd";
import { ArrowUpRight } from "lucide-react";

const findService = cache(async (slug: string) => {
  if (!isValidServiceSlug(slug)) return null;

  try {
    return await getServiceBySlug(await createClient(), slug);
  } catch (error) {
    console.error("Unable to load public service content.", {
      slug,
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    throw new Error("Service content is temporarily unavailable.");
  }
});

function getLocalIntroduction(title: string) {
  const serviceType = title.toLowerCase();

  if (
    serviceType.includes("pre-wedding") ||
    serviceType.includes("pre wedding")
  ) {
    return "Pre-wedding photography in Bengaluru gives couples space to tell their story before the wedding day. FotoIndia is based in Vijayanagar.";
  }

  if (serviceType.includes("wedding")) {
    return "Wedding photography in Bengaluru brings together ceremony moments, candid frames and family portraits. FotoIndia is based in Vijayanagar.";
  }

  if (serviceType.includes("maternity")) {
    return "Maternity photography in Bengaluru can preserve this stage of family life through portraits and personal moments. FotoIndia is based in Vijayanagar.";
  }

  if (
    serviceType.includes("baby shower") ||
    serviceType.includes("baby-shower")
  ) {
    return "Baby shower photography in Bengaluru captures the people and shared moments around the celebration. FotoIndia is based in Vijayanagar.";
  }

  if (serviceType.includes("birthday")) {
    return "Birthday photography in Bengaluru focuses on the people and moments that make each celebration personal. FotoIndia is based in Vijayanagar.";
  }

  if (serviceType.includes("event")) {
    return "Event photography in Bengaluru documents the gathering, its people and the moments worth remembering. FotoIndia is based in Vijayanagar.";
  }

  return `For our ${title.toLowerCase()} service in Bengaluru, contact our team to discuss photography or videography for your occasion. FotoIndia is based in Vijayanagar.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await findService(slug);

  if (!service) {
    return {
      title: "Photography Services",
      description:
        "Explore professional photography and videography services by FotoIndia in Bengaluru.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const pageUrl = `https://fotoindia.in/${service.slug}`;

  const imageUrl = service.image || "/images/hero.png";

  return {
    title: `${service.title} in Bengaluru`,
    description: service.description,

    alternates: {
      canonical: `/${service.slug}`,
    },

    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "FotoIndia",
      url: pageUrl,
      title: `${service.title} in Bengaluru | FotoIndia`,
      description: service.description,
      images: [
        {
          url: imageUrl,
          alt: service.alt || `${service.title} by FotoIndia`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${service.title} in Bengaluru | FotoIndia`,
      description: service.description,
      images: [imageUrl],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await findService(slug);

  if (!service) notFound();

  const pageUrl = `https://fotoindia.in/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.title,
    description: service.description,
    url: pageUrl,
    image: service.image || "https://fotoindia.in/images/hero.png",
    provider: {
      "@id": "https://fotoindia.in/#business",
    },
    areaServed: {
      "@type": "City",
      name: "Bengaluru",
      containedInPlace: {
        "@type": "State",
        name: "Karnataka",
      },
    },
    serviceType: service.title,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://fotoindia.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: service.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Keep your existing page sections below */}
      <ServicePageHero
        title={service.title}
        description={service.description}
        introduction={getLocalIntroduction(service.title)}
        image={service.image}
        alt={service.alt}
        bookingHref={`/booking?service=${encodeURIComponent(service.id)}`}
      />

      <section
        id="service-portfolio"
        className="scroll-mt-24 bg-[#fffdf9] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-12 grid min-w-0 gap-6 md:grid-cols-[1fr_0.65fr] md:items-end lg:mb-16">
            <div className="min-w-0">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#987658]" />
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#8a6d54]">
                  Selected stories
                </p>
              </div>

              <h2 className="serif max-w-3xl break-words text-4xl leading-[1.05] tracking-tight text-[#392b24] sm:text-5xl lg:text-6xl">
                Moments we&apos;ve turned into memories.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#817367] md:justify-self-end">
              Explore a selection of our {service.title.toLowerCase()}{" "}
              photographs. Every frame is created with attention to the people,
              emotions and details that make each story unique.
            </p>
          </div>

          <div className="min-w-0">
            <GalleryGrid serviceId={service.id} />
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#fffdf9] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#987658]/15 blur-3xl" />

        <div className="mx-auto grid w-full max-w-7xl min-w-0 gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="min-w-0">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-[#c6a98c]" />
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#c6a98c]">
                Your story starts here
              </p>
            </div>

            <h2 className="serif max-w-3xl break-words text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              Let&apos;s make something worth remembering.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              Tell us about your occasion. We&apos;ll help you plan photography
              and videography that feels personal to your story.
            </p>
          </div>

          <Link
            href={`/booking?service=${encodeURIComponent(service.id)}`}
            className="inline-flex min-h-14 w-fit shrink-0 items-center gap-5 rounded-full bg-[#e9e0d5] px-7 py-4 text-xs font-medium uppercase tracking-[0.12em] text-[#392b24] transition-colors duration-300 hover:bg-[#987658]"
          >
            Book this service
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GalleryGrid from "@/components/GalleryGrid";
import { getServiceBySlug } from "@/lib/supabase/services";
import { createClient } from "@/lib/supabase/server";
import { isValidServiceSlug } from "@/lib/service-slug";
import ServicePageHero from "@/components/ServicePageHero";

import JsonLd from "@/components/JsonLd";

async function findService(slug: string) {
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
}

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
      />

      <ServicePageHero
        title={service.title}
        description={service.description}
        introduction={getLocalIntroduction(service.title)}
        image={service.image}
        alt={service.alt}
      />

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
              Portfolio
            </p>

            <h2 className="serif mt-3 break-words text-4xl sm:text-6xl">
              Our {service.title} Work
            </h2>
          </div>

          <GalleryGrid serviceId={service.id} />
        </div>
      </section>

      <section className="bg-[#211d19] px-5 py-20 text-white sm:px-8 lg:px-12 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-white/70">
            Let&apos;s Create Something Beautiful
          </p>

          <h2 className="mt-5 text-4xl font-serif sm:text-5xl">
            Book FotoIndia
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Get in touch with our team to discuss your photography requirements.
          </p>

          <Link
            href={`/booking?service=${encodeURIComponent(service.id)}`}
            className="mt-8 inline-block rounded-full bg-[#e7d8c5] px-7 py-3 text-sm font-medium text-[#171513] transition hover:bg-white"
          >
            Book This Service
          </Link>
        </div>
      </section>
    </main>
  );
}

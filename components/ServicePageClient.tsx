"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getServices, Service } from "@/lib/admin-store";
import GalleryGrid from "@/components/GalleryGrid";

export default function ServicePageClient({ slug }: { slug: string }) {
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = getServices().find((item) => item.slug === slug);
    setService(found || null);
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-black/50">Loading...</p>
      </main>
    );
  }

  if (!service) {
    return (
      <main className="flex min-h-screen items-center justify-center px-5">
        <div className="text-center">
          <h1 className="text-4xl font-serif">Service Not Found</h1>
          <p className="mt-4 text-black/50">
            The photography service you are looking for does not exist.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-black px-6 py-3 text-sm text-white"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="px-5 pb-16 pt-24 sm:px-8 lg:px-12 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.25em] text-black/45">
            MG Entertainment
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl font-serif leading-[1.05] sm:text-6xl lg:text-7xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-black/55 sm:text-lg">
            {service.description}
          </p>
        </div>
      </section>

      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#e7e0d6]">
          {service.image ? (
            <img
              src={service.image}
              alt={service.alt}
              className="aspect-[16/8] w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[16/8] items-center justify-center text-black/40">
              Service image coming soon
            </div>
          )}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-black/45">
              Portfolio
            </p>
            <h2 className="mt-3 text-4xl font-serif sm:text-5xl">
              Our {service.title} Work
            </h2>
          </div>
          <GalleryGrid serviceId={service.id} />
        </div>
      </section>

      <section className="bg-[#171513] px-5 py-20 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-white/45">
            Let&apos;s Create Something Beautiful
          </p>
          <h2 className="mt-5 text-4xl font-serif sm:text-5xl">
            Book MG Entertainment
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/55">
            Get in touch with our team to discuss your photography requirements.
          </p>
          <Link
            href="/#contact"
            className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm font-medium text-black"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}

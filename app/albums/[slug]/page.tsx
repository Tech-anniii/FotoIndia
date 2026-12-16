
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { cache } from "react";

import AlbumGallery from "@/components/AlbumGallery";
import { getCoupleAlbumBySlug, getCoupleAlbumImages } from "@/lib/supabase/albums";
import { createClient } from "@/lib/supabase/server";
import { isOptimizablePublicImage } from "@/lib/public-service-image";

type AlbumPageProps = {
  params: Promise<{ slug: string }>;
};

const getPublishedAlbum = cache(async (slug: string) => {
  const client = await createClient();
  return getCoupleAlbumBySlug(client, slug, true);
});

function formatWeddingDate(date: string | null) {
  if (!date) return null;

  // Parse date-only values without a timezone shift.
  const [year, month, day] = date.split("-").map(Number);

  if (!year || !month || !day) return date;

  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function generateMetadata({
  params,
}: AlbumPageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = await getPublishedAlbum(slug);

  if (!album) {
    return {
      title: "Album Not Found | FotoIndia",
    };
  }

  const description =
    album.description ||
    `Explore the wedding photographs of ${album.coupleNames}, captured by FotoIndia.`;

  return {
    title: `${album.coupleNames} | Wedding Album | FotoIndia`,
    description,
    alternates: {
      canonical: `https://fotoindia.in/albums/${album.slug}`,
    },
    openGraph: {
      title: `${album.coupleNames} | FotoIndia`,
      description,
      type: "website",
      url: `https://fotoindia.in/albums/${album.slug}`,
      images: album.coverImage ? [album.coverImage] : [],
    },
  };
}

export default async function CoupleAlbumPage({ params }: AlbumPageProps) {
  const { slug } = await params;
  const album = await getPublishedAlbum(slug);

  if (!album) {
    notFound();
  }

  const images = await getCoupleAlbumImages(await createClient(), album.id);
  const weddingDate = formatWeddingDate(album.weddingDate);

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#33231d]">
      {/* Album hero */}
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-[#241914] sm:min-h-[65vh]">
        {album.coverImage && (
          <Image
            src={album.coverImage}
            alt={album.coverAlt || `${album.coupleNames} wedding cover`}
            fill
            priority
            unoptimized={!isOptimizablePublicImage(album.coverImage)}
            sizes="100vw"
            className="object-cover opacity-55"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16 lg:px-12">
          <Link
            href="/albums"
            aria-label="Back to albums"
            className="mb-8 inline-flex min-h-11 min-w-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#e8c9a8]">
            A FotoIndia Wedding Story
          </p>

          <h1 className="max-w-4xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {album.coupleNames}
          </h1>

          {(weddingDate || album.location) && (
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
              {weddingDate && <span>{weddingDate}</span>}
              {weddingDate && album.location && (
                <span className="text-white/40">•</span>
              )}
              {album.location && <span>{album.location}</span>}
            </div>
          )}
        </div>
      </section>

      {/* Album introduction */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9b765d]">
            The Wedding Collection
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-snug sm:text-4xl">
            Moments made timeless.
          </h2>

          {album.description && (
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#79695f] sm:text-base">
              {album.description}
            </p>
          )}

          <div className="mx-auto mt-8 h-px w-16 bg-[#b99576]" />
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#9b887b]">
            {images.length} photographs
          </p>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="mx-auto max-w-[1600px] px-4 pb-20 sm:px-8 lg:px-12">
        <AlbumGallery images={images} coupleNames={album.coupleNames} />
      </section>

      {/* Booking CTA */}
      <section className="bg-[#30221c] px-5 py-16 text-center text-white sm:py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d7b99b]">
          Your story deserves to be remembered
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-snug sm:text-4xl">
          Let&apos;s capture your beautiful moments.
        </h2>

        <Link
          href="/booking"
          className="mt-8 inline-flex border border-[#d7b99b] px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#f5e8dc] transition duration-300 hover:bg-[#d7b99b] hover:text-[#30221c]"
        >
          Book Your Session
        </Link>
      </section>
    </main>
  );
}

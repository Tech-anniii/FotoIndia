
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import FilmsGallery from "@/components/FilmsGallery";
import { getFilms } from "@/lib/supabase/films";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Wedding Films & Cinematic Stories | FotoIndia",
  description:
    "Explore wedding films, cinematic wedding stories and beautiful moments captured by FotoIndia.",
  alternates: {
    canonical: "https://fotoindia.in/films",
  },
  openGraph: {
    title: "Wedding Films | FotoIndia",
    description:
      "Watch cinematic wedding stories and memorable moments captured by FotoIndia.",
    url: "https://fotoindia.in/films",
    type: "website",
  },
};

export default async function FilmsPage() {
  const supabase = await createClient();
  const films = await getFilms(supabase, true);
  const featuredFilm = films[0];

  const featuredThumbnail = featuredFilm
    ? featuredFilm.thumbnailUrl ||
      `https://img.youtube.com/vi/${featuredFilm.youtubeVideoId}/hqdefault.jpg`
    : null;

  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#33231d]">
      {/* Hero */}
      <section className="relative flex min-h-[55vh] items-center justify-center overflow-hidden bg-[#2b1e18] sm:min-h-[65vh]">
        {featuredThumbnail && (
          <Image
            src={featuredThumbnail}
            alt="Featured FotoIndia wedding film"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover opacity-35"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-[#241914]/50 to-[#241914]/85" />

        <div className="relative z-10 mx-auto max-w-4xl px-5 py-28 text-center sm:px-8">
          <Link
            href="/"
            aria-label="Back to home"
            className="mb-10 inline-flex min-h-11 min-w-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/75 transition hover:text-white"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <p className="text-xs uppercase tracking-[0.35em] text-[#e4c4a3]">
            FotoIndia Cinematic Stories
          </p>

          <h1 className="mt-6 font-serif text-5xl leading-tight text-white sm:text-6xl md:text-7xl">
            Films
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Every celebration has a story worth remembering. Discover our
            collection of cinematic films, heartfelt moments and timeless
            memories.
          </p>

          <div className="mx-auto mt-9 h-px w-16 bg-[#d7b99b]" />
        </div>
      </section>

      {/* Films collection */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9b765d]">
            Our Collection
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-snug text-[#38271f] sm:text-4xl">
            Stories in every frame.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#82736a]">
            Relive the emotions, celebrations and little moments that make
            every wedding unforgettable.
          </p>

          <div className="mx-auto mt-7 h-px w-14 bg-[#b99576]" />
        </div>

        <FilmsGallery films={films} />
      </section>

      {/* Booking CTA */}
      <section className="bg-[#30221c] px-5 py-16 text-center text-white sm:py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-[#d7b99b]">
          Your story, beautifully told
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl leading-snug sm:text-4xl">
          Let&apos;s create something unforgettable.
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/65">
          From the smallest details to the biggest celebrations, let us
          capture your moments in a film you can revisit forever.
        </p>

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

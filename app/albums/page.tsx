import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { getCoupleAlbums } from "@/lib/supabase/albums";
import { createClient } from "@/lib/supabase/server";
import { isOptimizablePublicImage } from "@/lib/public-service-image";

export const metadata: Metadata = {
  title: "Wedding Albums | FotoIndia",
  description:
    "Explore wedding photography stories captured by FotoIndia. Discover beautiful moments, celebrations and memories from our couples.",
  alternates: {
    canonical: "/albums",
  },
  openGraph: {
    title: "Wedding Albums | FotoIndia",
    description:
      "Explore wedding photography stories and beautiful memories captured by FotoIndia.",
    url: "https://fotoindia.in/albums",
    siteName: "FotoIndia",
    locale: "en_IN",
    type: "website",
  },
};

function formatWeddingDate(date: string | null) {
  if (!date) return null;

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return null;

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export default async function AlbumsPage() {
  const supabase = await createClient();
  const albums = await getCoupleAlbums(supabase, true);

  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#34251e]">
      {/* Editorial hero */}
      <section className="relative overflow-hidden bg-[#eee5dc] px-5 py-24 sm:px-8 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-[100px]"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#b89a7f]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#907966]">
              The wedding stories
            </p>
            <span className="h-px w-8 bg-[#b89a7f]" />
          </div>

          <h1 className="font-serif text-5xl leading-tight tracking-[-0.04em] sm:text-6xl md:text-7xl">
            Albums of love,
            <br />
            <span className="italic text-[#98775d]">moments for life.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#79695e] sm:text-base">
            Every couple has a story worth remembering. Explore the
            celebrations, emotions and little moments we have captured through
            our lens.
          </p>
        </div>
      </section>

      {/* Album collection */}
      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#98775d]">
                A collection of memories
              </p>

              <h2 className="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
                Our wedding albums
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#79695e] sm:text-right">
              Each album brings together the moments, people and emotions that
              made a celebration unforgettable.
            </p>
          </div>

          {albums.length > 0 ? (
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((album, index) => {
                const weddingDate = formatWeddingDate(album.weddingDate);

                return (
                  <Link
                    key={album.id}
                    href={`/albums/${album.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#e4d9ce]">
                      {album.coverImage ? (
                        <Image
                          src={album.coverImage}
                          alt={
                            album.coverAlt ||
                            `${album.coupleNames} wedding album`
                          }
                          fill
                          unoptimized={
                            !isOptimizablePublicImage(album.coverImage)
                          }
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <span className="font-serif text-2xl italic text-[#907966]">
                            FotoIndia
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                        <span className="text-[9px] uppercase tracking-[0.25em]">
                          Wedding story {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 transition-all duration-300 group-hover:bg-white group-hover:text-[#34251e]">
                          ↗
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-2xl tracking-tight transition-colors group-hover:text-[#98775d] sm:text-3xl">
                          {album.coupleNames}
                        </h3>

                        {(weddingDate || album.location) && (
                          <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-[#907966]">
                            {[weddingDate, album.location]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                    </div>

                    {album.description && (
                      <p className="mt-3 line-clamp-2 text-sm leading-7 text-[#79695e]">
                        {album.description}
                      </p>
                    )}

                    <span className="mt-4 inline-block border-b border-[#b89a7f] pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#49372c] transition-all duration-300 group-hover:border-[#49372c]">
                      Explore album
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="border border-dashed border-[#cfc1b4] px-6 py-20 text-center">
              <p className="font-serif text-3xl italic text-[#79695e]">
                Beautiful stories are on their way.
              </p>

              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#907966]">
                Our wedding albums will appear here once they are published.
                Please check back soon.
              </p>

              <Link
                href="/booking"
                className="mt-7 inline-flex min-h-11 items-center border-b border-[#98775d] text-xs font-semibold uppercase tracking-[0.2em] text-[#49372c]"
              >
                Plan your photoshoot
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

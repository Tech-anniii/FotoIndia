import Link from "next/link";
import type { CoupleAlbum, GalleryItem } from "@/lib/cms-types";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import { createClient } from "@/lib/supabase/server";
import { getCoupleAlbums } from "@/lib/supabase/albums";
import { getGallery } from "@/lib/supabase/gallery";
import PortfolioReveal from "@/components/PortfolioReveal";
function normalizeCategory(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function isWedding(category: string) {
  const normalized = normalizeCategory(category);

  return normalized.includes("wedding") && !normalized.includes("prewedding");
}

function isPreWedding(category: string) {
  return normalizeCategory(category).includes("prewedding");
}

function PhotoCard({ item, index }: { item: GalleryItem; index: number }) {
  return (
    <article
      className={`portfolio-story-card portfolio-story-card-${index + 1} group`}
    >
      <Link
        href={`/portfolio/${item.id}`}
        className="block"
        aria-label={`View ${item.title}`}
      >
        <div className="portfolio-story-image">
          {item.image ? (
            <PublicServiceImage
              src={item.image}
              alt={item.alt || item.title}
              sizes="(max-width: 768px) 100vw, 50vw"
              layout="intrinsic"
              width={1200}
              height={1500}
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
            />
          ) : (
            <div className="flex aspect-[4/5] items-center justify-center bg-[#e7e0d6] text-sm text-[#766b60]">
              Image coming soon
            </div>
          )}
          <span className="portfolio-story-image-index">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="serif text-2xl text-[#29231e]">{item.title}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[.2em] text-[#81766b]">
              {item.category}
            </p>
          </div>
          <span aria-hidden="true" className="portfolio-story-arrow">
            ↗
          </span>
        </div>
      </Link>
    </article>
  );
}

function StorySection({
  eyebrow,
  title,
  description,
  items,
  sectionId,
  reverse = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  items: GalleryItem[];
  sectionId: string;
  reverse?: boolean;
}) {
  if (!items.length) return null;

  return (
    <section
      id={sectionId}
      className={`portfolio-stories-section ${
        reverse ? "portfolio-stories-reverse" : ""
      }`}
    >
      <PortfolioReveal className="portfolio-stories-heading">
        <p className="text-[10px] uppercase tracking-[.28em] text-[#92765d]">
          {eyebrow}
        </p>
        <h2 className="serif mt-4 text-4xl leading-[1.05] text-[#29231e] sm:text-5xl md:text-6xl">
          {title}
        </h2>
        <p className="mt-5 max-w-md text-sm leading-7 text-[#766b60]">
          {description}
        </p>
        <span className="portfolio-stories-rule" />
      </PortfolioReveal>

      <PortfolioReveal className="portfolio-stories-grid">
        {items.slice(0, 3).map((item, index) => (
          <PhotoCard key={item.id} item={item} index={index} />
        ))}
      </PortfolioReveal>
    </section>
  );
}

function AlbumCard({ album, index }: { album: CoupleAlbum; index: number }) {
  return (
    <Link
      href={`/albums/${album.slug}`}
      className={`portfolio-album-card group portfolio-album-card-${index + 1}`}
    >
      <div className="portfolio-album-image">
        {album.coverImage ? (
          <PublicServiceImage
            src={album.coverImage}
            alt={album.coverAlt || `${album.coupleNames} wedding album`}
            sizes="(max-width: 768px) 100vw, 33vw"
            layout="intrinsic"
            width={1000}
            height={1200}
            className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex aspect-[4/5] items-center justify-center bg-[#e7e0d6] text-sm text-[#766b60]">
            Album cover coming soon
          </div>
        )}
        <span className="portfolio-album-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="serif text-2xl text-[#29231e]">{album.coupleNames}</h3>
          {album.location && (
            <p className="mt-1 text-[10px] uppercase tracking-[.18em] text-[#81766b]">
              {album.location}
            </p>
          )}
        </div>
        <span aria-hidden="true" className="portfolio-story-arrow">
          ↗
        </span>
      </div>
    </Link>
  );
}

export default async function PortfolioCollections() {
  let gallery: GalleryItem[] = [];
  let albums: CoupleAlbum[] = [];

  try {
    const client = await createClient();

    const [galleryResult, albumResult] = await Promise.allSettled([
      getGallery(client),
      getCoupleAlbums(client, true),
    ]);

    if (galleryResult.status === "fulfilled") {
      gallery = galleryResult.value;
    }

    if (albumResult.status === "fulfilled") {
      albums = albumResult.value.filter((album) => album.coverImage);
    }
  } catch {
    // Keep the portfolio page available if content cannot be loaded.
  }

  const weddingPhotos = gallery.filter((item) => isWedding(item.category));

  const preWeddingPhotos = gallery.filter((item) =>
    isPreWedding(item.category),
  );

  return (
    <div className="portfolio-collections">
      <PortfolioReveal className="portfolio-collections-intro">
        <p className="text-[10px] uppercase tracking-[.3em] text-[#92765d]">
          Stories in every frame
        </p>
        <h2 className="serif mt-4 text-4xl leading-tight text-[#29231e] md:text-6xl">
          Every story deserves
          <br />
          <em className="font-normal">to be remembered.</em>
        </h2>
      </PortfolioReveal>

      <StorySection
        sectionId="wedding-stories"
        eyebrow="The celebration"
        title="Wedding Stories"
        description="The people, traditions and little moments that make a wedding uniquely yours."
        items={weddingPhotos}
      />

      <StorySection
        sectionId="pre-wedding-stories"
        eyebrow="Before the forever"
        title="Pre-Wedding Stories"
        description="A glimpse into your story, captured in the places and moments that feel like you."
        items={preWeddingPhotos}
        reverse
      />

      <section id="couple-albums" className="portfolio-albums-section">
        <PortfolioReveal className="portfolio-albums-heading">
          <div className="flex flex-col gap-5 border-b border-[#cfc4b7] pb-7 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[.28em] text-[#92765d]">
                Complete collections
              </p>
              <h2 className="serif mt-4 text-4xl text-[#29231e] md:text-6xl">
                Couple Albums
              </h2>
            </div>

            <Link
              href="/albums"
              className="w-fit border-b border-[#92765d] pb-2 text-xs uppercase tracking-[.16em] text-[#514438] transition-colors hover:text-[#92765d]"
            >
              Explore all albums ↗
            </Link>
          </div>
        </PortfolioReveal>

        {albums.length > 0 ? (
          <PortfolioReveal className="portfolio-albums-grid">
            {albums.slice(0, 3).map((album, index) => (
              <AlbumCard key={album.id} album={album} index={index} />
            ))}
          </PortfolioReveal>
        ) : (
          <p className="py-12 text-center text-sm text-[#766b60]">
            Couple albums will be featured here soon.
          </p>
        )}
      </section>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { isOptimizablePublicImage } from "@/lib/public-service-image";
type GalleryImage = {
  id: string;
  imageUrl: string;
  alt: string;
};

type AlbumGalleryProps = {
  images: GalleryImage[];
  coupleNames: string;
};

export default function AlbumGallery({
  images,
  coupleNames,
}: AlbumGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeViewer = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length,
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length,
        );
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % images.length,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, images.length]);

  if (images.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-serif text-2xl text-[#3b2922]">Photos coming soon</p>
        <p className="mt-3 text-sm text-[#806e63]">
          This album is being prepared. Please check back soon.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="columns-1 gap-3 sm:columns-2 sm:gap-5 lg:columns-3">
        {images.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View photo ${index + 1} from ${coupleNames}'s album`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-[#eee8e2] text-left sm:mb-5"
          >
            <Image
              src={photo.imageUrl}
              alt={
                photo.alt || `${coupleNames} wedding photograph ${index + 1}`
              }
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized={!isOptimizablePublicImage(photo.imageUrl)}
              className="!static !block !h-auto !w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />

            <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
          </button>
        ))}
      </div>

      {activeIndex !== null && images[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${coupleNames} photo viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={closeViewer}
        >
          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close photo viewer"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/15"
          >
            <X size={19} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/15 sm:left-6"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>

          <div
            className="relative h-[78vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={images[activeIndex].id}
              src={images[activeIndex].imageUrl}
              alt={
                images[activeIndex].alt || `${coupleNames} wedding photograph`
              }
              fill
              sizes="100vw"
              unoptimized={
                !isOptimizablePublicImage(images[activeIndex].imageUrl)
              }
              priority
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white/15 sm:right-6"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm tracking-widest text-white/75">
            {activeIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}

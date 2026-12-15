
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type HeroSlide = {
  src: string;
  alt: string;
};

type AboutHeroCarouselProps = {
  images: HeroSlide[];
};

export default function AboutHeroCarousel({
  images,
}: AboutHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = images.length > 0 ? images : [
    {
      src: "/images/hero.png",
      alt: "FotoIndia photography and films",
    },
  ];

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, [slides.length]);

  const previousSlide = useCallback(() => {
    setActiveIndex(
      (current) => (current - 1 + slides.length) % slides.length,
    );
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;

    const interval = window.setInterval(nextSlide, 5000);

    return () => window.clearInterval(interval);
  }, [nextSlide, slides.length]);

  return (
    <section className="relative isolate flex min-h-[350px] items-center overflow-hidden bg-[#392b24] sm:min-h-[450px] lg:min-h-[550px]">
      {/* Background carousel */}
      {slides.map((slide, index) => (
        <div
          key={`${slide.src}-${index}`}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== activeIndex}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 text-[#fffaf5] sm:px-10 lg:px-16">
        <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.4em] text-[#e4c8ad] sm:text-xs">
          FotoIndia · Photography &amp; Films
        </p>

        <h1 className="serif max-w-5xl text-5xl leading-[1.08] sm:text-6xl md:text-7xl lg:text-[96px]">
          Embark on a
          <br />
          <span className="italic text-[#e4c8ad]">
            journey of love.
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
          Every celebration has a story. We capture the emotions, people and
          little moments that make yours unforgettable.
        </p>

        <Link
          href="/booking"
          className="mt-8 inline-flex min-h-12 items-center gap-3 border border-white/70 px-7 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-white hover:text-[#392b24]"
        >
          Begin your story
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Carousel controls */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 sm:bottom-8 sm:right-10 lg:right-16">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous image"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition hover:bg-white hover:text-[#392b24]"
          >
            <ChevronLeft size={19} />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={`${slide.src}-indicator`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-1 transition-all duration-300 ${
                  index === activeIndex
                    ? "w-8 bg-white"
                    : "w-3 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next image"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition hover:bg-white hover:text-[#392b24]"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      )}

      <div className="absolute bottom-8 left-7 z-10 hidden text-[9px] uppercase tracking-[0.3em] text-white/70 sm:block lg:left-16">
        Bengaluru · India
      </div>
    </section>
  );
}

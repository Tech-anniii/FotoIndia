
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: ReactNode;
  slideCount: number;
};

export default function HeroCarouselClient({
  children,
  slideCount,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  function goToSlide(index: number) {
    const container = containerRef.current;
    if (!container || slideCount === 0) return;

    const nextIndex = (index + slideCount) % slideCount;

    container.scrollTo({
      left: nextIndex * container.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });

    setActiveIndex(nextIndex);
  }

  useEffect(() => {
    if (paused || slideCount <= 1) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % slideCount;
        const container = containerRef.current;

        container?.scrollTo({
          left: next * container.clientWidth,
          behavior: "smooth",
        });

        return next;
      });
    }, 5500);

    return () => window.clearInterval(interval);
  }, [paused, slideCount]);

  if (slideCount === 0) return null;

  return (
    <div
      className="absolute inset-0"
      role="region"
      aria-roledescription="carousel"
      aria-label="FotoIndia featured photography"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div
        ref={containerRef}
        className="flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={() => {
          const container = containerRef.current;
          if (!container) return;

          const index = Math.round(
            container.scrollLeft / container.clientWidth
          );

          setActiveIndex(index);
        }}
      >
        {children}
      </div>

      {slideCount > 1 && (
        <>
          <div className="absolute bottom-8 left-5 z-20 flex items-center gap-2 md:left-12">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="Previous photograph"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-white hover:text-[#1d1a17]"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="Next photograph"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-white transition hover:bg-white hover:text-[#1d1a17]"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <div
            className="absolute bottom-12 right-5 z-20 flex items-center gap-2 md:right-12"
            aria-label={`Slide ${activeIndex + 1} of ${slideCount}`}
          >
            {Array.from({ length: slideCount }).map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to photograph ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-8 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

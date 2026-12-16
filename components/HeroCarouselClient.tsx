
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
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
  const activeIndexRef = useRef(0);

  const goToSlide = useCallback(
    (index: number) => {
      const container = containerRef.current;

      if (!container || slideCount <= 0) return;

      const nextIndex = (index + slideCount) % slideCount;
      activeIndexRef.current = nextIndex;

      container.scrollTo({
        left: nextIndex * container.clientWidth,
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
      });

      setActiveIndex((current) =>
        current === nextIndex ? current : nextIndex
      );
    },
    [slideCount]
  );

  useEffect(() => {
    if (paused || slideCount <= 1) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      goToSlide(activeIndexRef.current + 1);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [paused, slideCount, goToSlide]);

  if (slideCount === 0) return null;

  return (
    <div
      className="w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="FotoIndia featured photography"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          setPaused(false);
        }
      }}
    >
      {/* Floating Photography Slides */}
      <div
        ref={containerRef}
        className="flex h-[clamp(280px,48vw,510px)] w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={() => {
          const container = containerRef.current;
          if (!container) return;

          const index = Math.round(
            container.scrollLeft / container.clientWidth
          );

          const nextIndex = Math.min(index, slideCount - 1);

          if (nextIndex !== activeIndexRef.current) {
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
          }
        }}
      >
        {children}
      </div>

      {/* Minimal Editorial Controls */}
      {slideCount > 1 && (
        <div className="mt-6 flex items-center justify-between px-1 text-[#51453a] sm:mt-8 sm:px-4">
          <span className="font-serif text-lg italic sm:text-2xl">
            Moments, honestly.
          </span>

          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="Previous photographs"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#51453a]/25 transition-colors hover:bg-[#51453a]/10 hover:opacity-80"
            >
              <ChevronLeft size={19} aria-hidden="true" />
            </button>

            <span
              aria-live="polite"
              className="text-[10px] tabular-nums tracking-widest text-[#8b7a69]"
            >
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(slideCount).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="Next photographs"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#51453a]/25 transition-colors hover:bg-[#51453a]/10 hover:opacity-80"
            >
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

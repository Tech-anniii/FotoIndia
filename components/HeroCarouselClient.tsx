
"use client";

import {
  Children,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Props = {
  children: ReactNode;
  slideCount: number;
};

export default function HeroCarouselClient({
  children,
  slideCount,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const items = Children.toArray(children);
  const count = Math.min(items.length, slideCount);

  const goToSlide = useCallback(
    (index: number) => {
      if (count <= 0) return;

      setActiveIndex((index + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (paused || count <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % count);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [paused, count]);

  if (count === 0) return null;

  return (
    <section
      className="w-full overflow-hidden bg-transparent py-8 sm:py-12 lg:py-1"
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
      {/* 3D carousel stage */}
      <div
        className="relative mx-auto h-[380px] w-full max-w-[1500px] overflow-hidden sm:h-[480px] lg:h-[570px]"
        style={{ perspective: "1400px" }}
      >

        <div
          className="absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {items.slice(0, count).map((item, index) => {
            let offset = index - activeIndex;

            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;

            const distance = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = distance <= 2;

            return (
              <div
                key={index}
                aria-hidden={!isActive}
                className="absolute left-1/2 top-1/2 h-[78%] w-[66vw] max-w-[340px] sm:h-[82%] sm:w-[340px] lg:w-[370px]"
                style={{
                  transform: `
                    translate(-50%, -50%)
                    translateX(${offset * 13}vw)
                    translateZ(${isActive ? 100 : -distance * 75}px)
                    rotateY(${offset * -32}deg)
                    scale(${isActive ? 1 : Math.max(0.72, 1 - distance * 0.13)})
                  `,
                  opacity: isVisible ? Math.max(0.35, 1 - distance * 0.2) : 0,
                  zIndex: count - distance,
                  pointerEvents: isActive ? "auto" : "none",
                  visibility: isVisible ? "visible" : "hidden",
                  transition:
                    "transform 1000ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease",
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
              >
                {item}
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel footer */}
      <div className="relative z-10 mx-auto mt-2 flex max-w-6xl items-center justify-between px-6 sm:px-10">
        <div>
          <p className="font-serif text-lg italic text-[#e9e0d5] sm:text-2xl">
            Every frame, a feeling.
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-[#a99a8c] sm:text-[10px]">
            FotoIndia Photography & Films
          </p>
        </div>

        <div className="flex items-center gap-2">
          {items.slice(0, count).map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show photograph ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => goToSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                activeIndex === index
                  ? "w-8 bg-[#e9e0d5]"
                  : "w-1.5 bg-[#e9e0d5]/35 hover:bg-[#e9e0d5]/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

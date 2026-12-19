
"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Pause, Play } from "lucide-react";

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
  const [userPaused, setUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const dotsRef = useRef<HTMLElement>(null);
  const activeDotRef = useRef<HTMLButtonElement>(null);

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
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () =>
      setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (paused || userPaused || prefersReducedMotion || count <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % count);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [paused, userPaused, prefersReducedMotion, count]);

  useEffect(() => {
    const dots = dotsRef.current;
    const activeDot = activeDotRef.current;
    if (!dots || !activeDot) return;

    const scrollLeft =
      activeDot.offsetLeft - (dots.clientWidth - activeDot.offsetWidth) / 2;
    dots.scrollTo({
      left: scrollLeft,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeIndex, prefersReducedMotion]);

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
                role="group"
                aria-hidden={!isActive}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                inert={!isActive}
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
                  transition: prefersReducedMotion
                    ? "none"
                    : "transform 1000ms cubic-bezier(0.22, 1, 0.36, 1), opacity 700ms ease",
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
          <p className="font-serif text-lg italic text-[#755733] sm:text-2xl">
            Every frame, a feeling.
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-[#a99a8c] sm:text-[10px]">
            FotoIndia Photography & Films
          </p>
        </div>

        <div className="flex min-w-0 items-center gap-1">
          {count > 1 && (
            <button
              type="button"
              aria-label={
                prefersReducedMotion
                  ? "Autoplay disabled by reduced-motion preference"
                  : userPaused
                    ? "Resume carousel autoplay"
                    : "Pause carousel autoplay"
              }
              aria-pressed={userPaused}
              disabled={prefersReducedMotion}
              onClick={() => setUserPaused((current) => !current)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#e9e0d5] transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
            >
              {userPaused ? (
                <Play aria-hidden="true" size={14} />
              ) : (
                <Pause aria-hidden="true" size={14} />
              )}
            </button>
          )}

         
        </div>
      </div>
    </section>
  );
}

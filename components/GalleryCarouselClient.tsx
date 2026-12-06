
"use client";

import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  children: ReactNode;
};

export default function GalleryCarouselClient({ children }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollGallery(direction: "left" | "right") {
    const container = scrollRef.current;

    if (!container) return;

    const firstSlide = container.firstElementChild as HTMLElement | null;
    const slideWidth = firstSlide?.getBoundingClientRect().width ?? 300;
    const gap = 20;

    container.scrollBy({
      left: direction === "right" ? slideWidth + gap : -(slideWidth + gap),
      behavior: "smooth",
    });
  }

  return (
    <div>
      {/* Carousel controls */}
      <div className="mb-5 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => scrollGallery("left")}
          aria-label="Scroll gallery left"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#817a72]/40 text-[#1d1a17] transition hover:bg-[#1d1a17] hover:text-white"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={() => scrollGallery("right")}
          aria-label="Scroll gallery right"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#817a72]/40 text-[#1d1a17] transition hover:bg-[#1d1a17] hover:text-white"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Horizontal scrolling gallery */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Featured photography gallery"
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}

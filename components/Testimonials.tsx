"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Quote,
  Star,
} from "lucide-react";

const testimonials = [
  {
    name: "Roopashree RM",
    review:
      "The photographer was highly skilled, paying great attention to detail and guiding me through the entire process. The results were stunning, and the editing was top-notch. The team understood what I wanted and delivered beyond expectations.",
    url: "https://www.google.com/maps/contrib/101339103580655924658/reviews?hl=en-IN",
  },
  {
    name: "Pooja Shri",
    review:
      "I got my entire wedding events captured by this amazing team! The entire team is very professional and will deliver the pics, videos and album as per your requirement. Truly exceptional team!",
    url: "https://www.google.com/maps/contrib/104907140244681761431/reviews?hl=en-IN",
  },
  {
    name: "Maongtemjen Lkr",
    review:
      "We had a positive experience with FOTO INDIA PHOTOGRAPHY; they were amiable, skilled, and creative. We hired them for a birthday celebration, and the results were excellent.",
    url: "https://www.google.com/maps/contrib/118298588414233269218/reviews?hl=en-IN",
  },
  {
    name: "Dod Ha",
    review:
      "Gagan and his crew from Foto India are thorough professionals and did an amazing job covering my son's wedding. They made sure every detail was captured beautifully and created custom videos that were outstanding.",
    url: "https://www.google.com/maps/contrib/112631517213626263084/reviews?hl=en-IN",
  },
  {
    name: "Jashwanth Gk",
    review:
      "Gagan is totally professional. Very flexible with his team for any wedding, maternity, traditional or pre-wedding shoot. I have recommended this place to many of my friends.",
    url: "https://www.google.com/maps/contrib/117250774048611992553/reviews?hl=en-IN",
  },
  {
    name: "roopak gowda",
    review:
      "Got my complete wedding event captured by this beautiful team. Very enthusiastic and talented team. Quality work at a reasonable price. I would definitely recommend them for photography and videography services.",
    url: "https://www.google.com/maps/contrib/100937468141970286435/reviews?hl=en-IN",
  },
  {
    name: "geet anju",
    review:
      "Foto India team is the best photographer I have ever hired. On time, and followed through on everything they said they would do. Amazing photographs!",
    url: "https://www.google.com/maps/contrib/107727647276329374642/reviews?hl=en-IN",
  },
  {
    name: "Lokesh krishna",
    review:
      "Absolutely stunning works! He has such an eye for great, natural photos and the album was great. You won't regret booking him.",
    url: "https://www.google.com/maps/contrib/103183564085862830840/reviews?hl=en-IN",
  },
  {
    name: "prasad artist",
    review:
      "Their photography and videography are exceptional, consistently garnering praise for their high quality and captivating work.",
    url: "https://www.google.com/maps/contrib/105641701675717915591/reviews?hl=en-IN",
  },
  {
    name: "Ruchika Srinivas",
    review: "Very professional photography. Good editing.",
    url: "https://www.google.com/maps/contrib/108015828391469023638/reviews?hl=en-IN",
  },
  {
    name: "diksha dinesh",
    review:
      "It was a great work by Foto India. The pictures came out so good, and so did the album and its arrangement. The team worked patiently and it was worth it.",
    url: "https://www.google.com/maps/contrib/100937468141533158002/reviews?hl=en-IN",
  },
];

type TestimonialItem = (typeof testimonials)[number];

function formatReviewerName(rawName: string) {
  return rawName
    .split(" ")
    .map((part) =>
      part === part.toUpperCase()
        ? part
        : part.charAt(0).toUpperCase() + part.slice(1)
    )
    .join(" ");
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function TestimonialTiltCard({
  item,
  index,
  isVisible,
}: {
  item: TestimonialItem;
  index: number;
  isVisible: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const displayName = formatReviewerName(item.name);
  const initials = getInitials(displayName);
  const storyNumber = String(index + 1).padStart(2, "0");

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  }

  return (
    <div
      className={`shrink-0 snap-start transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${Math.min(index * 60, 300)}ms` }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform,
          transformStyle: "preserve-3d",
          transition:
            glare.opacity === 1
              ? "transform 130ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms ease, border-color 300ms ease"
              : "transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms ease, border-color 300ms ease",
        }}
        className="group relative flex h-full w-[78vw] max-w-[310px] flex-col justify-between overflow-hidden rounded-xl border border-[#cfc3b3] bg-[#f1eae1] p-5 shadow-[0_10px_28px_rgba(33,26,22,0.04)] hover:border-[#a88a6d] hover:bg-[#f6f0e8] hover:shadow-[0_18px_40px_rgba(33,26,22,0.1)] sm:w-[305px]"
      >
        {/* Warm Interactive 3D Light Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-400"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(255, 253, 249, 0.52), rgba(168, 138, 109, 0.07) 45%, transparent 75%)`,
          }}
        />

        {/* Subtle Watermark Quote */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -top-4 select-none font-serif text-[84px] leading-none text-[#a88a6d]/[0.1] transition-transform duration-500 group-hover:scale-105 group-hover:text-[#a88a6d]/[0.16]"
        >
          ”
        </span>

        <div className="relative z-10">
          {/* Compact Card Header */}
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#cfc3b3] bg-[#e8e0d5]/80 text-[#92745e] transition-colors duration-300 group-hover:border-[#a88a6d] group-hover:bg-[#211a16] group-hover:text-[#f1eae1]">
                <Quote aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
              </span>

              <div
                className="flex items-center gap-0.5"
                aria-label="5 out of 5 stars"
              >
                {[...Array(5)].map((_, starIdx) => (
                  <Star
                    key={starIdx}
                    aria-hidden="true"
                    className="h-2.5 w-2.5 fill-[#a88a6d] text-[#a88a6d]"
                  />
                ))}
              </div>
            </div>

            <span className="font-serif text-[11px] tracking-widest text-[#92745e]">
              {storyNumber}
            </span>
          </div>

          {/* Review Quote */}
          <p className="text-[13.5px] leading-[1.68] text-[#564b44]">
            “{item.review}”
          </p>
        </div>

        {/* Compact Card Footer */}
        <div className="relative z-10 mt-5 flex items-center justify-between gap-2.5 border-t border-[#cfc3b3]/80 pt-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#cfc3b3] bg-[#e8e0d5] font-serif text-[11px] font-medium tracking-wider text-[#211a16] transition-colors duration-300 group-hover:border-[#a88a6d]"
            >
              {initials}
            </span>

            <div className="min-w-0">
              <h3 className="truncate text-[13px] font-semibold tracking-tight text-[#211a16]">
                {displayName}
              </h3>

              <p className="text-[8.5px] uppercase tracking-[0.18em] text-[#92745e]">
                Google Review
              </p>
            </div>
          </div>

          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${displayName}'s Google review profile`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#cfc3b3] bg-[#e8e0d5]/60 text-[#92745e] transition-all duration-300 hover:border-[#211a16] hover:bg-[#211a16] hover:text-[#f1eae1] group-hover:border-[#a88a6d]"
          >
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45"
              strokeWidth={1.75}
            />
          </a>
        </div>
      </article>
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function handleTrackScroll() {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(100);
      return;
    }

    const ratio = track.scrollLeft / maxScroll;
    setScrollProgress(Math.min(100, Math.max(0, ratio * 100)));

    const approxIndex = Math.round(ratio * (testimonials.length - 1));
    setActiveIndex(approxIndex);
  }

  function scrollTrack(direction: "left" | "right") {
    const track = trackRef.current;
    if (!track) return;

    const cardStep = 320;
    track.scrollBy({
      left: direction === "left" ? -cardStep : cardStep,
      behavior: "smooth",
    });
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#e8e0d5] px-5 py-12 text-[#211a16] sm:px-8 md:py-16 lg:px-12"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-10 h-[340px] w-[340px] rounded-full bg-[#a88a6d]/[0.09] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Compact Editorial Header */}
        <div
          className={`mb-7 flex flex-col justify-between gap-4 border-b border-[#cfc3b3] pb-6 transition-all duration-700 ease-out md:flex-row md:items-end ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <div>
            <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
              <span className="h-px w-7 bg-[#a88a6d]" />
              <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#92745e]">
                Client experiences
              </p>

              <span className="inline-flex items-center gap-1 rounded-full border border-[#cfc3b3] bg-[#f1eae1] px-2.5 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.16em] text-[#211a16]">
                <Star
                  aria-hidden="true"
                  className="h-2.5 w-2.5 fill-[#a88a6d] text-[#a88a6d]"
                />
                5.0 · Google Reviews
              </span>
            </div>

            <h2
              id="testimonials-heading"
              className="serif font-serif text-3xl font-light leading-tight tracking-tight sm:text-4xl"
            >
              Words that stay.
              <span className="ml-2 italic text-[#92745e]">
                Memories that last.
              </span>
            </h2>

            <p className="mt-2 max-w-lg text-xs leading-6 text-[#75675d] sm:text-sm">
              A few words from the people who trusted us with their special
              moments.
            </p>
          </div>

          {/* Right Controls: Compact CTA + Carousel Arrows */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/booking"
              className="group relative inline-flex h-10 w-fit shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#211a16] px-5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#f1eae1] shadow-[0_8px_20px_rgba(33,26,22,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3f3026]"
            >
              <CalendarDays
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#d6bfa9]"
                strokeWidth={1.75}
              />
              <span>Book Your Session</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack("left")}
                aria-label="Scroll to previous testimonials"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cfc3b3] bg-[#f1eae1] text-[#211a16] transition-all duration-300 hover:border-[#211a16] hover:bg-[#211a16] hover:text-[#f1eae1] active:scale-95"
              >
                <ArrowLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() => scrollTrack("right")}
                aria-label="Scroll to next testimonials"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#cfc3b3] bg-[#f1eae1] text-[#211a16] transition-all duration-300 hover:border-[#211a16] hover:bg-[#211a16] hover:text-[#f1eae1] active:scale-95"
              >
                <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal 3D Testimonial Showcase */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="testimonial-track -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 pt-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 [&::-webkit-scrollbar]:hidden"
          aria-label="Client testimonials. Scroll horizontally or use the arrow buttons to read more reviews."
        >
          {testimonials.map((item, index) => (
            <TestimonialTiltCard
              key={item.name}
              item={item}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Compact Progress Footer */}
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#cfc3b3] pt-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a88a6d]" />
            <p className="text-[9px] uppercase tracking-[0.22em] text-[#92745e]">
              Real experiences · Lasting memories
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="h-1 w-24 overflow-hidden rounded-full bg-[#cfc3b3]/70 sm:w-36"
            >
              <div
                className="h-full rounded-full bg-[#92745e] transition-all duration-200 ease-out"
                style={{
                  width: `${Math.max(15, scrollProgress)}%`,
                }}
              />
            </div>

            <p className="font-serif text-[11px] tracking-wider text-[#92745e]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

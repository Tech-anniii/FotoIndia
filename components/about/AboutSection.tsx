"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {ArrowUpRight, Camera, Film, Heart, MapPin, Sparkles } from "lucide-react";

const specialties = [
  {
    label: "Weddings",
    note: "Sacred rituals, candid emotions & multi-day celebrations",
    icon: Heart,
  },
  {
    label: "Pre-Wedding",
    note: "Natural, unhurried portraits crafted around your chemistry",
    icon: Camera,
  },
  {
    label: "Maternity & Baby Showers",
    note: "Warm, intimate chapters welcoming new beginnings",
    icon: Sparkles,
  },
  {
    num: "04",
    label: "Birthdays & Cinema",
    note: "Milestone gatherings & bespoke films for select occasions",
    icon: Film,
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeItem, setActiveItem] = useState<number>(0);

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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#f7f4ef] px-5 py-20 text-[#2b211c] sm:px-8 md:py-28 lg:px-12"
    >
      {/* Subtle Ambient Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[var(--accent,#8f6d53)]/[0.06] blur-3xl"
      />

      {/* Fine Architectural Vertical Guide Line on Desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[46%] hidden w-px bg-[#2b211c]/[0.06] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Metadata Strip */}
        <div
          className={`mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#2b211c]/12 pb-4 transition-all duration-700 ease-out md:mb-16 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--accent,#8f6d53)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent,#8f6d53)]">
              About FotoIndia
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#2b211c]/12 bg-[#efeae1]/70 px-3.5 py-1 text-[9.5px] uppercase tracking-[0.22em] text-[var(--muted,#736459)]">
            <MapPin
              aria-hidden="true"
              className="h-3 w-3 text-[var(--accent,#8f6d53)]"
              strokeWidth={1.75}
            />
            <span>Vijayanagar · Bengaluru</span>
          </div>
        </div>

        {/* Main 2-Column Editorial Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Headline & Studio Signature (5 Cols) */}
          <div
            className={`transition-all duration-1000 ease-out lg:col-span-5 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h2
              id="about-heading"
              className="serif font-serif text-4xl leading-[1.12] tracking-tight text-[#2b211c] sm:text-5xl md:text-[54px]"
            >
              More than photography.
              <br />
              <span className="italic text-[var(--accent,#8f6d53)]">
                We tell your story.
              </span>
            </h2>

            {/* Editorial Pull-Quote Callout */}
            <blockquote className="mt-8 border-l-2 border-[var(--accent,#8f6d53)]/60 pl-5">
              <p className="font-serif text-lg italic leading-relaxed text-[#46372f] sm:text-xl">
                “Thoughtful photography, cinematic videography, and calm,
                professional event experiences.”
              </p>
              <footer className="mt-2 text-[9px] uppercase tracking-[0.24em] text-[var(--muted,#736459)]">
                Studio Philosophy · Bengaluru
              </footer>
            </blockquote>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
             
              <Link
                href="/about"
                className="group inline-flex min-h-11 items-center gap-1.5 border-b border-[var(--accent,#8f6d53)]/50 pb-0.5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent,#8f6d53)] transition-colors hover:border-[#2b211c] hover:text-[#2b211c]"
              >
                <span>Our full story</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Narrative Essay & Interactive Craft Ledger (7 Cols) */}
          <div
            className={`transition-all duration-1000 ease-out lg:col-span-7 lg:pl-8 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "160ms" }}
          >
            {/* Narrative Copy */}
            <div className="space-y-5">
              <p className="text-base leading-[1.85] text-[var(--muted,#736459)] sm:text-[17px]">
                Every event has its own energy, emotions and unforgettable
                moments. Our job is to preserve those moments through
                thoughtful photography, cinematic videography and professional
                event experiences.
              </p>

              <p className="text-base leading-[1.85] text-[var(--muted,#736459)] sm:text-[17px]">
                Based in{" "}
                <span className="font-medium text-[#2b211c]">
                  Vijayanagar, Bengaluru
                </span>
                , FotoIndia photographs weddings, pre-wedding sessions,
                maternity and baby-shower celebrations, birthdays and events,
                with videography available for selected occasions.
              </p>
            </div>

            {/* Interactive Editorial Index of Occasions */}
            <div className="mt-10 border-t border-[#2b211c]/15">
              <div className="flex items-center justify-between py-3">
                <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[var(--accent,#8f6d53)]">
                  What We Document
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--muted,#736459)]">
                  Photo &amp; Selected Cinema
                </span>
              </div>

              <div className="divide-y divide-[#2b211c]/12 border-y border-[#2b211c]/12">
                {specialties.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = activeItem === idx;

                  return (
                    <div
                      key={item.label}
                      onMouseEnter={() => setActiveItem(idx)}
                      onClick={() => setActiveItem(idx)}
                      className={`group cursor-pointer px-3 py-4 transition-all duration-300 sm:px-4 ${
                        isSelected
                          ? "bg-[#efeae1]/90"
                          : "hover:bg-[#efeae1]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                         

                          <h3 className="font-serif text-lg text-[#2b211c] transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                            {item.label}
                          </h3>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={`hidden text-xs text-[var(--muted,#736459)] transition-opacity duration-300 sm:inline ${
                              isSelected ? "opacity-100" : "opacity-70"
                            }`}
                          >
                            {item.note}
                          </span>

                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                              isSelected
                                ? "border-[var(--accent,#8f6d53)] bg-[#2b211c] text-[#f7f4ef]"
                                : "border-[#2b211c]/15 text-[var(--muted,#736459)]"
                            }`}
                          >
                            <Icon size={13} strokeWidth={1.6} />
                          </span>
                        </div>
                      </div>

                      {/* Mobile note reveal */}
                      <p className="mt-1.5 pl-8 text-xs text-[var(--muted,#736459)] sm:hidden">
                        {item.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
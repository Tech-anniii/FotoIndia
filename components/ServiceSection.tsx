"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight} from "lucide-react";

type ServicesSectionProps = {
  children?: ReactNode;
};

export default function ServicesSection({ children }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="services-showcase relative isolate scroll-mt-24 overflow-hidden bg-[#f1e9e1] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      {/* Ambient Warm Lighting Orbs */}
      <div
        aria-hidden="true"
        className="services-orb services-orb-one pointer-events-none absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-[#9b795c]/[0.09] blur-3xl transition-transform duration-1000"
      />
      <div
        aria-hidden="true"
        className="services-orb services-orb-two pointer-events-none absolute -bottom-40 -right-24 h-[520px] w-[520px] rounded-full bg-[#8a6d54]/[0.08] blur-3xl transition-transform duration-1000"
      />

      {/* Subtle Editorial Vertical Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#392b24]/[0.04] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Editorial Eyebrow Bar */}
        <div
          className={`mb-8 flex flex-wrap items-center justify-between gap-4 transition-all duration-1000 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-[#9b795c]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a6d54]">
              The art of preserving moments
            </p>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[#8a6d54]">
            <span>Featured services</span>
          </div>
        </div>

        {/* Section Heading & Split Editorial Intro */}
        <div
          className={`services-heading grid gap-10 border-b border-[#392b24]/15 pb-12 transition-all duration-1000 ease-out md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-16 md:pb-16 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "120ms" }}
        >
          <div>
            <h2
              id="services-heading"
              className="services-title font-serif text-5xl leading-[1.06] tracking-tight text-[#392b24] sm:text-6xl md:text-7xl lg:text-[84px]"
            >
              Every story deserves
              <br />
              <span className="services-title-accent italic text-[#8a6d54]">
                its own frame.
              </span>
            </h2>
          </div>

          <div className="md:pb-2">
            <p className="max-w-md text-sm leading-8 text-[#79695d] sm:text-base">
              From intimate celebrations to grand occasions, we create
              photographs and films that preserve the emotions, details and
              memories that matter.
            </p>
          </div>
        </div>

        {/* Services Introduction & Interactive 3D Action Bar */}
        <div
          className={`flex flex-col justify-between gap-7 py-9 transition-all duration-1000 ease-out sm:flex-row sm:items-center ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "220ms" }}
        >
          <div className="flex items-center gap-4">
            <span className="hidden h-9 w-px bg-[#9b795c]/50 sm:block" />
            <p className="max-w-md text-[10px] uppercase leading-6 tracking-[0.22em] text-[#8a6d54]">
              Thoughtfully captured.
              <br />
              Beautifully remembered.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <Link
              href="/booking"
              className="services-text-link group relative inline-flex min-h-11 items-center gap-2.5 py-1 text-sm font-medium text-[#795c45] transition-colors duration-300 hover:text-[#392b24]"
            >
              <span>Discuss your event</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
              <span className="absolute bottom-1 left-0 h-px w-0 bg-[#392b24] transition-all duration-500 ease-out group-hover:w-full" />
            </Link>

            <Link
              href="/services"
              className="services-all-link group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full border border-[#8c7059]/40 bg-[#392b24] px-7 text-xs font-medium uppercase tracking-[0.16em] text-[#f5eee5] shadow-[0_12px_30px_rgba(57,43,36,0.16)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#392b24] hover:bg-[#4e3b31] hover:shadow-[0_20px_40px_rgba(57,43,36,0.24)] active:translate-y-0"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10">Explore all services</span>
              <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#f5eee5]/15 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#f5eee5]/25">
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                  strokeWidth={1.8}
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Framed Stage for Featured Service Cards (Rendered on Server) */}
        <div
          className={`services-grid-stage relative mt-2 rounded-3xl border border-[#392b24]/10 bg-[#f5eee5]/45 p-4 shadow-[0_24px_60px_rgba(57,43,36,0.06)] backdrop-blur-sm transition-all duration-1000 ease-out sm:p-6 lg:p-8 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "340ms" }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[#9b795c]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[#9b795c]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#9b795c]/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#9b795c]/60"
          />

          {children}
        </div>

        {/* Bottom Editorial Detail */}
        <div
          className={`mt-16 flex flex-col justify-between gap-4 border-t border-[#392b24]/15 pt-6 transition-all duration-1000 ease-out sm:flex-row sm:items-center ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
          style={{ transitionDelay: "440ms" }}
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9b795c]" />
            <p className="text-[9px] uppercase tracking-[0.28em] text-[#8a6d54]">
              FotoIndia · Photography & Films
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-3 text-xs font-medium tracking-wide text-[#795c45] transition-colors duration-300 hover:text-[#392b24]"
          >
            <span>View our complete collection</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#392b24]/20 transition-all duration-300 group-hover:border-[#392b24] group-hover:bg-[#392b24] group-hover:text-[#f5eee5]">
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
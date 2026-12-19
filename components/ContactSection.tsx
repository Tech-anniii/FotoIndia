"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { businessInfo } from "@/lib/site";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyTimeoutRef = useRef<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [copiedField, setCopiedField] = useState<"phone" | "address" | null>(
    null
  );
  const [copyError, setCopyError] = useState("");

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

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

  async function handleCopy(text: string, field: "phone" | "address") {
    setCopyError("");

    if (!navigator.clipboard) {
      setCopyError("Copying is unavailable in this browser.");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopiedField(null);
        copyTimeoutRef.current = null;
      }, 2000);
    } catch {
      setCopyError("Unable to copy. Please select and copy the text manually.");
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#e9e0d5] px-5 py-24 text-[#1d1a17] sm:px-8 md:py-32 lg:px-12"
    >
      {/* Subtle Top & Bottom Architectural Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#1d1a17]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[var(--accent,#8f6d53)]/[0.08] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Studio Concierge Masthead */}
        <div
          className={`mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#1d1a17]/15 pb-4 transition-all duration-700 ease-out md:mb-16 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent,#8f6d53)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent,#8f6d53)]">
              Your story starts here
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-[9.5px] uppercase tracking-[0.22em] text-[var(--muted,#6e5f55)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#398231] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#398231]" />
            </span>
            <span>Book Now</span>
          </div>
        </div>

        {/* Asymmetrical Split Concierge Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Editorial Invitation & Interactive Channel Rows (7 Cols) */}
          <div
            className={`transition-all duration-1000 ease-out lg:col-span-7 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h2
              id="contact-heading"
              className="serif font-serif text-4xl leading-[1.08] tracking-tight text-[#1d1a17] sm:text-5xl md:text-6xl lg:text-[66px]"
            >
              Have a moment
              <br />
              <span className="italic text-[var(--accent,#8f6d53)]">
                worth capturing?
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted,#6e5f55)]">
              Tell us about your celebration, photography needs or upcoming
              event. We would love to hear what you are planning.
            </p>

            {/* Interactive Stationery Channel Rows */}
            <div className="mt-10 divide-y divide-[#1d1a17]/15 border-y border-[#1d1a17]/15">
              {/* Row 01: Primary Online Booking */}
              <Link
                href="/booking"
                className="group relative flex items-center justify-between gap-4 overflow-hidden px-3 py-5 transition-colors duration-300 hover:bg-[#1d1a17] hover:text-[#f5eee8] sm:px-5"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1d1a17]/20 bg-[#f3ece3] text-[#1d1a17] transition-colors duration-300 group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white">
                    <CalendarDays
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={1.75}
                    />
                  </span>

                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.24em] text-[var(--accent,#8f6d53)] transition-colors group-hover:text-[#d7bfa9]">
                      Online Consultation
                    </span>
                    <span className="mt-0.5 block font-serif text-xl sm:text-2xl">
                      Book a Session
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-[var(--muted,#6e5f55)] transition-colors group-hover:text-white/75 sm:inline">
                    Check availability &amp; packages
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1d1a17]/20 transition-all duration-300 group-hover:border-white/30 group-hover:bg-white group-hover:text-[#1d1a17]">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </Link>

              {/* Row 02: Direct Telephone */}
              <a
                href={businessInfo.phone.telephoneUrl}
                className="group relative flex items-center justify-between gap-4 overflow-hidden px-3 py-5 transition-colors duration-300 hover:bg-[#1d1a17] hover:text-[#f5eee8] sm:px-5"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#1d1a17]/20 bg-[#f3ece3] text-[#1d1a17] transition-colors duration-300 group-hover:border-white/25 group-hover:bg-white/10 group-hover:text-white">
                    <Phone
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={1.75}
                    />
                  </span>

                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.24em] text-[var(--accent,#8f6d53)] transition-colors group-hover:text-[#d7bfa9]">
                       Direct Studio Line
                    </span>
                    <span className="mt-0.5 block font-serif text-xl sm:text-2xl">
                      Call FotoIndia
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden text-xs tracking-wide text-[var(--muted,#6e5f55)] transition-colors group-hover:text-white/80 sm:inline">
                    {businessInfo.phone.display}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1d1a17]/20 transition-all duration-300 group-hover:border-white/30 group-hover:bg-white group-hover:text-[#1d1a17]">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </a>

              {/* Row 03: WhatsApp Concierge */}
              <a
                href={businessInfo.phone.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-between gap-4 overflow-hidden px-3 py-5 transition-colors duration-300 hover:bg-[#398231] hover:text-white sm:px-5"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#398231]/30 bg-[#398231]/12 text-[#398231] transition-colors duration-300 group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white">
                    <MessageCircle
                      aria-hidden="true"
                      className="h-4 w-4"
                      strokeWidth={1.75}
                    />
                  </span>

                  <div>
                    <span className="block text-[9px] uppercase tracking-[0.24em] text-[#398231] transition-colors group-hover:text-white/85">
                      Instant Chat
                    </span>
                    <span className="mt-0.5 block font-serif text-xl sm:text-2xl">
                      WhatsApp us
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-[var(--muted,#6e5f55)] transition-colors group-hover:text-white/85 sm:inline">
                    Quick inquiries &amp; quotes
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#398231]/35 text-[#398231] transition-all duration-300 group-hover:border-white/40 group-hover:bg-white group-hover:text-[#398231]">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Archival Studio Dossier & Location Sheet (5 Cols) */}
          <div
            className={`transition-all duration-1000 ease-out lg:col-span-5 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "180ms" }}
          >
            <div className="relative border border-[#1d1a17]/15 bg-[#f3ece3] p-7 sm:p-9">
              {/* Architectural Corner Registration Marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-[var(--accent,#8f6d53)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-[var(--accent,#8f6d53)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-[var(--accent,#8f6d53)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[var(--accent,#8f6d53)]"
              />

              {/* Dossier Header */}
              <div className="flex items-center justify-between border-b border-[#1d1a17]/12 pb-4">
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[var(--accent,#8f6d53)]">
                  Studio Location
                </span>
                <span className="font-serif text-xs italic text-[var(--muted,#6e5f55)]">
                  Bengaluru · India
                </span>
              </div>

              {/* Address Block with One-Click Copy */}
              <div className="mt-6">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1d1a17]/15 bg-[#e9e0d5] text-[#1d1a17]">
                    <MapPin
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                      strokeWidth={1.75}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-xl text-[#1d1a17]">
                      FotoIndia Photography
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted,#6e5f55)]">
                      {businessInfo.address.full}
                    </p>
                  </div>
                </div>

                {/* Quick Utility Copy Strip */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-y border-[#1d1a17]/10 py-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(businessInfo.phone.display, "phone")
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1d1a17]/15 bg-[#e9e0d5]/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#1d1a17] transition hover:border-[#1d1a17] hover:bg-[#1d1a17] hover:text-[#f5eee8]"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3 w-3 text-[#398231]" />
                        <span>Number Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Phone</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(businessInfo.address.full, "address")
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1d1a17]/15 bg-[#e9e0d5]/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#1d1a17] transition hover:border-[#1d1a17] hover:bg-[#1d1a17] hover:text-[#f5eee8]"
                  >
                    {copiedField === "address" ? (
                      <>
                        <Check className="h-3 w-3 text-[#398231]" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>

                {copyError && (
                  <p role="alert" className="mt-2 text-xs text-red-700">
                    {copyError}
                  </p>
                )}

                {/* Studio Consultation Note */}
                <div className="mt-5 flex items-center gap-3 text-xs text-[var(--muted,#6e5f55)]">
                  <Clock
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent,#8f6d53)]"
                    strokeWidth={1.75}
                  />
                  <span>In-studio &amp; virtual consultations by appointment</span>
                </div>
              </div>

              {/* Google Maps Action Bar */}
              <a
                href={businessInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Find FotoIndia on Google Maps (opens in a new tab)"
                className="group mt-7 flex min-h-12 w-full items-center justify-between border border-[#1d1a17] bg-[#1d1a17] px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#f5eee8] transition-all duration-300 hover:bg-[#40362d]"
              >
                <span>Find us on Google Maps</span>
                <ExternalLink
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
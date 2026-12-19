
import Link from "next/link";
import Image from "next/image";
import FeaturedHeroCarousel from "@/components/FeaturedHeroCarousel";
import HeroBackgroundVideo from "@/components/HeroBackgroundVideo";
import { preload } from "react-dom";
  

export default function HeroSection() {
  preload("/images/hero-video-poster.webp", {
    as: "image",
    fetchPriority: "high",
  });
  return (
    <section
      aria-label="FotoIndia Featured Showcase"
      className="relative isolate flex min-h-[650px] flex-col justify-between overflow-hidden bg-[#f1e9e1] px-4 pb-10 pt-12 text-[#392b24] sm:min-h-[720px] sm:px-8 sm:pb-12 sm:pt-24 md:min-h-screen lg:px-12"
    >
      {/* Background Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <HeroBackgroundVideo />
      </div>

      {/* Beige Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#f1e9e1]/50"
      />

      {/* Ambient Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_50%_32%,rgba(255,253,249,0.55),rgba(241,233,225,0.12)_62%,transparent_80%)]"
      />

      {/* Center Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-[3] hidden w-px -translate-x-1/2 bg-[#392b24]/[0.04] lg:block"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-center justify-between">

        {/* Logo and Tagline */}
        <div className="flex w-full flex-col items-center">
          <Link
            href="/"
            aria-label="FotoIndia home"
            className="group relative mb-5 text-center transition-transform duration-500 hover:scale-[1.02] md:mb-6"
          >
            <Image
              src="/images/foto-india-logo.png"
              alt="FotoIndia"
              width={648}
              height={137}
              priority
              style={{
                width: "420px",
                maxWidth: "85vw",
                height: "auto",
              }}
              className="mx-auto object-contain"
            />
          </Link>

          <div className="mb-7 flex items-center justify-center gap-4 md:mb-9">
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-[#89796c]/45 sm:block"
            />

            <p className="max-w-xl text-center text-[10px] font-medium uppercase leading-6 tracking-[0.28em] text-[#89796c] sm:text-[11px]">
              Wedding Photographers &amp; Filmmakers
            </p>

            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-[#89796c]/45 sm:block"
            />
          </div>
        </div>

        {/* Featured Gallery */}
        <div className="relative my-auto w-full py-5 sm:py-8">
          <FeaturedHeroCarousel />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import FeaturedHeroCarousel from "@/components/FeaturedHeroCarousel";

export default function HeroSection() {
  return (
    <section
      aria-label="FotoIndia Featured Showcase"
      className="relative isolate flex flex-col justify-between overflow-hidden bg-[#f1e9e1] px-4 pb-10 pt-12 text-[#392b24] sm:px-8 sm:pb-12 sm:pt-24 md:min-h-screen lg:px-12"
    >
      {/* Blurred Background Video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-2] overflow-hidden"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-[1px] sm:blur-[5px]"
        >
          <source src="/videos/about-background.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Warm Beige Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-1] bg-[#f1e9e1]/75"
      />

      {/* Ambient Radial Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_32%,rgba(255,253,249,0.88),rgba(241,233,225,0.2)_62%,transparent_80%)]"
      />

      {/* Subtle Architectural Vertical Center Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#392b24]/[0.04] lg:block"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-center justify-between">
        {/* Top Masthead & Brand Identity */}
        <div className="flex w-full flex-col items-center">
          {/* FotoIndia Brand Logo */}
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

          {/* Editorial Tagline */}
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

        {/* Floating Cinematic Gallery */}
        <div className="relative my-auto w-full py-5 sm:py-8">
          <FeaturedHeroCarousel />
        </div>
      </div>
    </section>
  );
}

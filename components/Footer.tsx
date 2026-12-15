import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { businessInfo } from "@/lib/site";
import FeaturedHeroCarousel from "@/components/FeaturedHeroCarousel";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "The Blog", href: "/blog" },
  { label: "Contact Us", href: "/booking" },
];

type FooterProps = {
  /** Optional server-rendered carousel slot to prevent client-bundle leakage of server-only Supabase imports */
  carousel?: ReactNode;
};

export function Footer({ carousel }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-[#3b2022] text-[#eadbd0]">
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#d7b9a8]/[0.06] blur-3xl"
      />

      {/* Booking Call to Action Section */}
      <section className="relative flex min-h-[380px] flex-col items-center justify-center px-6 py-24 text-center sm:min-h-[430px]">
        <div className="inline-flex items-center gap-3">
          <span className="h-px w-6 bg-[#c5a99b]/50" />
          <p className="text-[9px] font-medium uppercase tracking-[0.36em] text-[#c5a99b]">
            FotoIndia Photography &amp; Films
          </p>
          <span className="h-px w-6 bg-[#c5a99b]/50" />
        </div>

        <h2 className="mt-7 font-serif text-3xl leading-[1.16] tracking-tight text-[#f3e6dd] sm:text-4xl md:text-5xl">
          Ready to immortalize
          <br />
          your{" "}
          <span className="italic font-normal text-[#d7b9a8]">
            love story?
          </span>
        </h2>

        <p className="mt-6 max-w-sm text-[10px] uppercase leading-6 tracking-[0.22em] text-[#c7aaa0]">
          Reach out to us and let&apos;s start
          <br className="hidden sm:inline" /> planning your timeless frames
          together.
        </p>

        <Link
          href="/booking"
          aria-label="Book a photography session"
          className="group mt-9 inline-flex items-center gap-3 border border-[#d7b9a8]/50 bg-[#eadbd0]/[0.04] px-7 py-3.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#eadbd0] backdrop-blur-sm transition-all duration-300 hover:border-[#eadbd0] hover:bg-[#eadbd0] hover:text-[#3b2022]"
        >
          <span>Inquire Now</span>
          <ArrowRight
            size={14}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:translate-x-1.5"
          />
        </Link>
      </section>

      {/* Architectural Brand Divider with Center Logo Medallion */}
      <div className="relative flex h-px items-center justify-center bg-gradient-to-r from-transparent via-[#c9aaa0]/45 to-transparent">
        <div className="absolute flex h-[86px] w-[86px] items-center justify-center rounded-full border border-[#e4c9bd]/60 bg-[#3b2022] p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
          <div className="flex h-full w-full items-center justify-center rounded-full border border-[#e4c9bd]/80 bg-[#4f8eb8] px-2 transition-transform duration-500 hover:scale-105">
            <Image
              src="/images/foto-india-logo.png"
              alt="FotoIndia"
              width={648}
              height={137}
              priority
              className="mx-auto h-8 w-auto object-contain sm:h-10"
            />
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <section className="mx-auto max-w-5xl px-5 pb-14 pt-24 sm:px-8">
        <p className="mx-auto max-w-lg text-center font-serif text-base italic leading-7 text-[#dfc8bd] sm:text-lg">
          &ldquo;Documenting the moments you&apos;ll cherish forever,
          <br className="hidden sm:block" />
          because every frame deserves to tell a story.&rdquo;
        </p>

        {/* Editorial Navigation Links with Center-Expanding Hover Underline */}
        <nav
          aria-label="Footer navigation"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-9"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#d7c2b8]/85 transition-colors duration-300 hover:text-white"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-[#d7b9a8] transition-all duration-300 ease-out group-hover:w-full"
              />
            </Link>
          ))}
        </nav>

        {/* Featured Portfolio Carousel Showcase */}
        <div className="mx-auto mt-10 w-full max-w-[600px] overflow-hidden border border-[#d9b9ad]/20 bg-[#2d1719]/50 p-2 shadow-inner">
          {carousel ?? <FeaturedHeroCarousel />}
        </div>

        {/* Contact Details & WhatsApp CTA */}
        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            <a
              href={businessInfo.phone.telephoneUrl}
              className="inline-flex items-center gap-2 border border-[#d9b9ad]/20 bg-[#2e181a]/60 px-4 py-2 text-xs tracking-wider text-[#e4cfc4] transition-all duration-300 hover:border-[#d7b9a8]/60 hover:text-white"
            >
              <Phone size={13} strokeWidth={1.5} className="text-[#c5a99b]" />
              <span>{businessInfo.phone.display}</span>
            </a>

            <a
              href={`mailto:${businessInfo.email}`}
              className="inline-flex items-center gap-2 border border-[#d9b9ad]/20 bg-[#2e181a]/60 px-4 py-2 text-xs tracking-wider text-[#e4cfc4] transition-all duration-300 hover:border-[#d7b9a8]/60 hover:text-white"
            >
              <Mail size={13} strokeWidth={1.5} className="text-[#c5a99b]" />
              <span>{businessInfo.email}</span>
            </a>
          </div>

          <p className="inline-flex max-w-md items-center justify-center gap-1.5 text-[10px] leading-5 tracking-[0.12em] text-[#c2a59b]">
            <MapPin
              size={12}
              strokeWidth={1.5}
              className="shrink-0 text-[#c5a99b]"
            />
            <span>{businessInfo.address.full}</span>
          </p>

          <a
            href={businessInfo.phone.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-1 inline-flex items-center gap-2 border-b border-[#d9b8a8]/50 pb-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#e2c3b3] transition-all duration-300 hover:border-white hover:text-white"
          >
            <span>Connect on WhatsApp</span>
            <ArrowUpRight
              size={13}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* Brand Signature */}
        <div className="mt-12 flex flex-col items-center gap-2">
          <div className="h-px w-10 bg-[#c9aaa0]/30" />
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#d7c2b8]/80">
            FotoIndia — Wedding Photographers &amp; Filmmakers
          </p>
        </div>
      </section>

      {/* Bottom Copyright & Legal Bar */}
      <div className="border-t border-[#d9b9ad]/25 bg-[#311a1c]/60 px-5 py-5">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 text-[9px] uppercase tracking-[0.16em] text-[#c3a69c] sm:flex-row">
          <p>
            © {new Date().getFullYear()} FotoIndia. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              Facebook
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              YouTube
            </a>
          </div>

          <Link
            href="/terms-and-conditions"
            className="transition-colors hover:text-white"
          >
            Terms &amp; Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
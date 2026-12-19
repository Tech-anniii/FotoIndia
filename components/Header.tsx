"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

type HeaderProps = {
  belowHero?: boolean;
};

const leftLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
];

const rightLinks = [
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

const mobileLinks = [
  ...leftLinks,
  ...rightLinks,
  { href: "/booking", label: "Book Us" },
];

export function Header({ belowHero = false }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  // Detect scroll to add subtle glassmorphism & shadow depth
  useEffect(() => {
    if (pathname === "/" && !belowHero) return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [belowHero, pathname]);

  // Close mobile drawer on Escape key press & prevent body scroll when open
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  if (pathname === "/" && !belowHero) return null;

  function closeMenu() {
    setMenuOpen(false);
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50  w-full transition-all duration-500 ${
        scrolled
          ? "bg-[#f5eee8]/92 backdrop-blur-md shadow-[0_8px_30px_rgb(48,37,31,0.06)]"
          : "bg-[#f5eee8]"
      } text-[#30251f]`}
    >
      {/* Subtle bottom editorial hairline */}
      <div className="border-b border-[#b9a99b]/45">
        <nav
          aria-label="Primary navigation"
          className={`relative mx-auto flex max-w-[1600px] items-center justify-between px-5 transition-all duration-300 md:px-8 lg:px-12 ${
            scrolled ? "min-h-[70px]" : "min-h-[84px]"
          }`}
        >
          {/* Left Section: Editorial Tagline Stamp + Primary Left Links */}
          <div className="flex min-w-0 flex-1 items-center">
            <Link
              href="/"
              aria-label="FotoIndia Photography home"
              className="group relative mr-6 hidden shrink-0 overflow-hidden border border-[#b9a99b]/70 bg-[#f9f5f1]/60 px-3 py-2 text-center transition-all duration-300 hover:border-[#a17b5e] sm:block md:mr-10"
            >
              <span className="relative z-10 block text-[8px] font-medium leading-[1.45] tracking-[0.2em] text-[#6f5d50] transition-colors duration-300 group-hover:text-[#30251f]">
                STORIES
                <br />
                IN EVERY FRAME
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-[#e9ded4]/80 transition-transform duration-300 ease-out group-hover:translate-x-0"
              />
            </Link>

            <div className="hidden items-center gap-6 lg:flex xl:gap-9">
              {leftLinks.map(({ href, label }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={label}
                    href={href}
                    className={`group relative py-2 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                      active
                        ? "text-[#a17b5e]"
                        : "text-[#44372f] hover:text-[#a17b5e]"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-1/2 h-[1px] -translate-x-1/2 bg-[#a17b5e] transition-all duration-300 ease-out ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Center Logo */}
          <Link
            href="/"
            aria-label="FotoIndia home"
            className="group absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center px-3 py-1 transition-transform duration-500 ease-out hover:scale-[1.03]"
          >
            <Image
              src="/images/foto-india-logo.png"
              alt="FotoIndia"
              width={648}
              height={137}
              priority
              className="mx-auto h-8 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Right Section: Links + Refined Book Us CTA + Minimal Social Icons */}
          <div className="flex min-w-0 flex-1 items-center justify-end">
            <div className="hidden items-center gap-6 lg:flex xl:gap-9">
              {rightLinks.map(({ href, label }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={label}
                    href={href}
                    className={`group relative py-2 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                      active
                        ? "text-[#a17b5e]"
                        : "text-[#44372f] hover:text-[#a17b5e]"
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-1/2 h-[1px] -translate-x-1/2 bg-[#a17b5e] transition-all duration-300 ease-out ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}

              {/* Highlighted Editorial CTA Button */}
              <Link
                href="/booking"
                className={`group inline-flex items-center gap-1.5 border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive("/booking")
                    ? "border-[#30251f] bg-[#30251f] text-[#f5eee8]"
                    : "border-[#30251f]/80 bg-transparent text-[#30251f] hover:border-[#30251f] hover:bg-[#30251f] hover:text-[#f5eee8]"
                }`}
              >
                <span>Book Us</span>
                <ArrowUpRight
                  size={12}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {/* Minimalist Social Icons */}
            <div className="ml-6 hidden items-center gap-3.5 border-l border-[#b9a99b]/50 pl-6 text-[#665044] xl:flex">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="transition-all duration-300 hover:-translate-y-0.5 hover:text-[#a17b5e]"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="transition-all duration-300 hover:-translate-y-0.5 hover:text-[#a17b5e]"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="transition-all duration-300 hover:-translate-y-0.5 hover:text-[#a17b5e]"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              ref={menuButtonRef}
              type="button"
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="ml-auto inline-flex h-10 w-10 items-center justify-center border border-[#b9a99b]/70 bg-[#f9f5f1]/50 text-[#30251f] transition-all duration-300 hover:border-[#a17b5e] hover:bg-[#e9ded4] active:scale-95 lg:hidden cursor-pointer"
            >
              {menuOpen ? (
                <X aria-hidden="true" size={18} strokeWidth={1.5} />
              ) : (
                <Menu aria-hidden="true" size={18} strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`overflow-hidden border-b border-[#b9a99b]/60 bg-[#f5eee8]/98 backdrop-blur-lg transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "max-h-[calc(100vh-70px)] opacity-100 shadow-xl"
            : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="px-6 pb-8 pt-4">
          <p className="mb-3 text-[8px] font-medium uppercase tracking-[0.26em] text-[#8a7566]">
            Stories in Every Frame
          </p>

          <nav aria-label="Mobile navigation" className="flex flex-col">
            {mobileLinks.map(({ href, label }) => {
              const active = isActive(href);
              const isBooking = href === "/booking";

              if (isBooking) {
                return (
                  <Link
                    key={label}
                    href={href}
                    onClick={closeMenu}
                    className="mt-5 flex items-center justify-between border border-[#30251f] bg-[#30251f] px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#f5eee8] transition-colors hover:bg-[#44372f]"
                  >
                    <span>{label}</span>
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </Link>
                );
              }

              return (
                <Link
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className={`flex min-h-[50px] items-center justify-between border-b border-[#b9a99b]/30 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${
                    active
                      ? "text-[#a17b5e]"
                      : "text-[#30251f] hover:text-[#a17b5e]"
                  }`}
                >
                  <span>{label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#a17b5e]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Drawer Footer & Socials */}
          <div className="mt-7 flex items-center justify-between pt-2 text-[#665044]">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#8a7566]">
              Follow Our Work
            </span>
            <div className="flex items-center gap-5 text-[11px]">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-[#a17b5e]"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-[#a17b5e]"
              >
                Facebook
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="transition-colors hover:text-[#a17b5e]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
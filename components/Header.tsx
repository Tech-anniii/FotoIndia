"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, Menu, X } from "lucide-react";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 md:px-6">
        <nav
          aria-label="Primary navigation"
          className="relative flex items-center justify-between rounded-full border border-white/10 bg-[#171512]/95 px-4 py-2.5 text-white shadow-[0_12px_36px_rgba(23,21,18,0.24)] backdrop-blur-xl transition-colors duration-300 md:px-6"
        >
          <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="FotoIndia Photography home"
              className="relative inline-flex h-12 w-[190px] shrink-0 items-center overflow-hidden text-white transition-opacity hover:opacity-80 sm:w-[220px]"
            >
              <Image
                src="/fotoindia-wordmark.png"
                alt="FotoIndia Photography"
                width={220}
                height={220}
                priority
                className="absolute left-0 top-1/2 h-[190px] w-[190px] max-w-none -translate-y-1/2 object-cover mix-blend-screen sm:h-[220px] sm:w-[220px]"
              />
            </Link>

            <div className="hidden items-center gap-8 text-sm md:flex">
              {navigationLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="inline-flex min-h-11 items-center transition hover:text-white/60"
                >
                  {label}
                </Link>
              ))}
            </div>

            <Link
              href="/booking"
              className="hidden min-h-11 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-[#e8d8c5] active:bg-[#d9c3aa] md:inline-flex"
            >
              <CalendarDays aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
              Book a Session
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors active:scale-[0.98] md:hidden ${menuOpen ? "border-[#e8d6c2] bg-[#e8d6c2] text-[#211a15]" : "border-white/25 text-white hover:border-white/60 hover:bg-white/10"}`}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="h-[22px] w-[22px]" strokeWidth={1.8} />
              ) : (
                <Menu aria-hidden="true" className="h-[22px] w-[22px]" strokeWidth={1.8} />
              )}
            </button>
          </div>

          <div
            id="mobile-navigation"
            hidden={!menuOpen}
            className="absolute inset-x-0 top-full mt-3 rounded-2xl border border-white/10 bg-[#211a15]/[0.98] p-3 text-white shadow-[0_18px_42px_rgba(23,21,18,0.32)] backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="grid gap-1">
              {navigationLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center rounded-lg px-4 py-3 text-sm transition hover:bg-white/10 active:bg-white/20"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/booking"
                onClick={closeMenu}
                className="mt-1 flex min-h-11 items-center justify-center rounded-full bg-white px-4 py-3 text-center text-sm font-medium text-black transition hover:bg-[#e8d8c5] active:bg-[#d9c3aa]"
              >
                <CalendarDays aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
                Book a Session
              </Link>
            </nav>
          </div>
        </nav>
      </div>
    </header>
  );
}

"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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
          className="relative flex items-center justify-between rounded-full border border-white/15 bg-[#171512]/95 px-5 py-3 text-white backdrop-blur-xl"
        >
          <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-xl font-semibold tracking-wide"
            >
              FotoIndia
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
              href="/#contact"
              className="hidden min-h-11 rounded-full bg-black px-5 py-2.5 text-sm font-medium transition hover:bg-white hover:text-black active:bg-neutral-200 active:text-black md:inline-flex"
            >
              Get a Quote
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={`inline-flex min-h-11 items-center justify-center rounded-full border border-white/60 px-4 py-2 text-sm font-medium active:scale-[0.98] md:hidden ${menuOpen ? "bg-white text-black" : "text-white"}`}
            >
              {menuOpen ? "Close menu" : "Menu"}
            </button>
          </div>

          <div
            id="mobile-navigation"
            hidden={!menuOpen}
            className="absolute inset-x-0 top-full mt-2 rounded-2xl border border-white/40 bg-[#171512] p-3 shadow-xl md:hidden"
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
                href="/#contact"
                onClick={closeMenu}
                className="mt-1 flex min-h-11 items-center justify-center rounded-full bg-white px-4 py-3 text-center text-sm font-medium text-black active:bg-neutral-200"
              >
                Get a Quote
              </Link>
            </nav>
          </div>
        </nav>
      </div>
    </header>
  );
}

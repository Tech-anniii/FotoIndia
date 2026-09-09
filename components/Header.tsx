import Link from "next/link";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 md:px-6">
        <nav className="flex items-center justify-between rounded-full border border-white/15 bg-black/30 px-5 py-3 text-white backdrop-blur-xl">
          <Link
            href="/"
            className="text-xl font-semibold tracking-wide"
          >
            MG <span className="font-light">ENTERTAINMENT</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/" className="transition hover:text-white/60">
              Home
            </Link>

            <Link href="/#services" className="transition hover:text-white/60">
              Services
            </Link>

            <Link href="/portfolio" className="transition hover:text-white/60">
              Portfolio
            </Link>

            <Link href="/#about" className="transition hover:text-white/60">
              About
            </Link>

            <Link href="/#contact" className="transition hover:text-white/60">
              Contact
            </Link>
          </div>

          <Link
            href="/#contact"
            className="rounded-full bg-black px-5 py-2.5 text-sm font-medium transition hover:bg-white/85"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
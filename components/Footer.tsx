import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#171512] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="text-2xl font-semibold tracking-wide"
            >
              MG <span className="font-light">ENTERTAINMENT</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
              Photography, videography and event experiences crafted
              to preserve your most memorable moments.
            </p>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Explore
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/55">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>

              <Link href="/#services" className="transition hover:text-white">
                Services
              </Link>

              <Link href="/portfolio" className="transition hover:text-white">
                Portfolio
              </Link>

              <Link href="/#about" className="transition hover:text-white">
                About
              </Link>

              <Link href="/#contact" className="transition hover:text-white">
                Contact
              </Link>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Contact
            </h3>

            <div className="mt-5 flex flex-col gap-4 text-sm text-white/55">

              <a
                href="tel:+919845207421"
                className="transition hover:text-white"
              >
                +91 98452 07421
              </a>

              <a
                href="https://wa.me/919845207421"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                WhatsApp
              </a>

              <p className="max-w-xs leading-6">
                1134, 3rd Main Road, 2nd Cross Road,
                Vijayanagar, Bengaluru, Karnataka 560040
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} MG Entertainment. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
import Link from "next/link";
import { businessInfo } from "@/lib/site";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#171512] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-2xl font-semibold tracking-wide"
            >
              FotoIndia
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/50">
              Photography, videography and event experiences crafted
              to preserve your most memorable moments.
            </p>
          </div>

          {/* EXPLORE */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Explore
            </h2>

            <nav
              aria-label="Footer navigation"
              className="mt-5 flex flex-col gap-3 text-sm text-white/55"
            >
              <Link href="/" className="inline-flex min-h-8 items-center transition hover:text-white">
                Home
              </Link>

              <Link href="/#services" className="inline-flex min-h-8 items-center transition hover:text-white">
                Services
              </Link>

              <Link href="/portfolio" className="inline-flex min-h-8 items-center transition hover:text-white">
                Portfolio
              </Link>

              <Link href="/#about" className="inline-flex min-h-8 items-center transition hover:text-white">
                About
              </Link>

              <Link href="/#contact" className="inline-flex min-h-8 items-center transition hover:text-white">
                Contact
              </Link>
            </nav>
          </div>

          {/* CONTACT */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Contact
            </h2>

            <div className="mt-5 flex flex-col gap-4 text-sm text-white/55">

              <a
                href={businessInfo.phone.telephoneUrl}
                className="inline-flex min-h-8 items-center transition hover:text-white"
              >
                <Phone aria-hidden="true" className="mr-2 h-4 w-4 shrink-0" strokeWidth={1.75} />
                {businessInfo.phone.display}
              </a>

              <a
                href={businessInfo.phone.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-8 items-center transition hover:text-white"
              >
                WhatsApp
              </a>

              <p className="inline-flex max-w-xs items-start leading-6">
                <MapPin aria-hidden="true" className="mr-2 mt-1 h-4 w-4 shrink-0" strokeWidth={1.75} />
                {businessInfo.address.full}
              </p>

              <a href={`mailto:${businessInfo.email}`} className="inline-flex min-h-8 items-center transition hover:text-white">
                <Mail aria-hidden="true" className="mr-2 h-4 w-4 shrink-0" strokeWidth={1.75} />
                {businessInfo.email}
              </a>

              <a
                href={businessInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View FotoIndia on Google Maps (opens in a new tab)"
                className="inline-flex min-h-8 items-center transition hover:text-white"
              >
                <MapPin aria-hidden="true" className="mr-2 h-4 w-4 shrink-0" strokeWidth={1.75} />
                View on Google Maps
                <ExternalLink aria-hidden="true" className="ml-1 h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-xs text-white/70">
            © {new Date().getFullYear()} FotoIndia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

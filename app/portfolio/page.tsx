import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PortfolioHero from "@/components/PortfolioHero";
import PortfolioCollections from "@/components/PortfolioCollections";
import PortfolioReveal from "@/components/PortfolioReveal";

export const metadata: Metadata = {
  title: "Photography Portfolio in Bengaluru",
  description:
    "Explore wedding, pre-wedding, maternity and event photography captured by FotoIndia in Bengaluru.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://fotoindia.in/portfolio",
    siteName: "FotoIndia",
    title: "Photography Portfolio in Bengaluru | FotoIndia",
    description: "Discover photography and videography by FotoIndia.",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "FotoIndia photography portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photography Portfolio in Bengaluru | FotoIndia",
    description: "Explore photography by FotoIndia.",
    images: ["/images/hero.png"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://fotoindia.in",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Portfolio",
      item: "https://fotoindia.in/portfolio",
    },
  ],
};

export default function PortfolioPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbSchema} />

      {/* Editorial portfolio hero */}
      <PortfolioHero />

      {/* Collection introduction */}
      <section className="relative px-5 pb-12 pt-20 sm:px-8 md:pb-16 md:pt-28">
        <PortfolioReveal className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1.1fr] md:items-end md:gap-16">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
              <span className="h-px w-8 bg-[var(--accent)]" />
              The FotoIndia collection
            </p>

            <h2 className="serif max-w-xl text-4xl leading-[1.12] tracking-[-0.035em] sm:text-5xl md:text-6xl">
              Stories worth
              <br />
              <span className="italic text-[var(--accent)]">remembering.</span>
            </h2>
          </div>

          <div className="max-w-lg md:ml-auto">
            <p className="text-sm leading-8 text-[var(--muted)] sm:text-base">
              From intimate celebrations to once-in-a-lifetime occasions, every
              photograph holds a feeling. Explore a collection of moments,
              people and stories captured with care.
            </p>

            <div className="mt-7 flex items-center gap-4">
              <span className="h-px w-10 bg-[#b9aa9a]" />
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#74685d]">
                Photography & Films
              </span>
            </div>
          </div>
        </PortfolioReveal>
      </section>

      {/* Existing dynamic portfolio collections */}
      <section aria-label="Photography collections" className="pb-20 md:pb-28">
        <PortfolioCollections />
      </section>

      {/* Booking call to action */}
      <section className="px-5 pb-20 sm:px-8 md:pb-28">
        <PortfolioReveal className="relative mx-auto max-w-7xl overflow-hidden bg-[#211d19] px-7 py-16 text-[#f3eee7] sm:px-12 md:px-16 md:py-24">
          {/* Decorative background details */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10 md:h-[30rem] md:w-[30rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full border border-white/10 md:h-[22rem] md:w-[22rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-1/2 w-1/2 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.08),transparent_70%)]"
          />

          <div className="relative z-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-3xl">
              <p className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#c8a995]">
                <span className="h-px w-8 bg-[#c8a995]" />
                Let’s create something meaningful
              </p>

              <h2 className="serif text-4xl leading-[1.12] tracking-[-0.035em] sm:text-5xl md:text-7xl">
                Your story deserves
                <br />
                <span className="italic text-[#c8a995]">to be remembered.</span>
              </h2>

              <p className="mt-7 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                Tell us about your celebration. We would love to hear your story
                and create photographs and films you can return to for years to
                come.
              </p>
            </div>

            <div className="relative">
              <Link
                href="/booking"
                className="group inline-flex min-h-14 items-center justify-center gap-8 border border-[#e9e0d5]/50 px-7 py-4 text-[10px] uppercase tracking-[0.2em] text-[#f3eee7] transition-all duration-300 hover:border-[#e9e0d5] hover:bg-[#e9e0d5] hover:text-[#211d19]"
              >
                Make an enquiry
                <span
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-14 border-t border-white/15 pt-5">
            <p className="text-[9px] uppercase tracking-[0.24em] text-white/40">
              FotoIndia · Wedding Photographers & Filmmakers
            </p>
          </div>
        </PortfolioReveal>
      </section>
    </main>
  );
}

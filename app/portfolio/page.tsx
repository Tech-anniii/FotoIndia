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
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full min-w-0 overflow-x-clip bg-[#f4eee6]"
    >
      <JsonLd data={breadcrumbSchema} />

      <PortfolioHero />

      {/* Editorial introduction */}
      <section className="relative w-full px-5 pb-16 pt-24 sm:px-8 md:pb-24 md:pt-32 lg:px-12">
        <PortfolioReveal className="mx-auto grid w-full max-w-[1400px] min-w-0 gap-10 md:grid-cols-[1fr_0.85fr] md:items-end md:gap-20">
          <div className="min-w-0">
            <p className="mb-6 flex items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-[#92745c]">
              <span className="h-px w-9 bg-[#92745c]" />
              The FotoIndia collection
            </p>

            <h2 className="serif max-w-2xl text-[clamp(2.7rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.045em] text-[#302820]">
              Not just photographs.
              <br />
              <span className="italic text-[#a17d61]">
                A lifetime of feelings.
              </span>
            </h2>
          </div>

          <div className="min-w-0 md:ml-auto md:max-w-lg">
            <p className="text-sm leading-8 text-[#756b60] sm:text-base">
              From intimate celebrations to once-in-a-lifetime occasions, every
              photograph holds a feeling. Explore a collection of moments,
              people and stories captured with care.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-[#b9aa9a]" />
              <span className="text-[9px] uppercase tracking-[0.24em] text-[#74685d]">
                Photography & Films
              </span>
            </div>
          </div>
        </PortfolioReveal>
      </section>

      {/* Dynamic collections */}
      <section
        id="collections"
        aria-label="Photography collections"
        className="w-full min-w-0 px-5 pb-24 sm:px-8 md:pb-32 lg:px-12"
      >
        <div className="mx-auto w-full max-w-[1400px] min-w-0">
          <PortfolioCollections />
        </div>
      </section>

      {/* Enquiry section */}
      <section className="w-full px-5 pb-20 sm:px-8 md:pb-28 lg:px-12">
        <PortfolioReveal className="portfolio-cta-panel relative mx-auto w-full max-w-[1400px] overflow-hidden bg-[#211914] px-7 py-16 text-[#f3eee7] sm:px-12 md:px-16 md:py-24">
          <div
            aria-hidden="true"
            className="portfolio-cta-ring portfolio-cta-ring-one"
          />
          <div
            aria-hidden="true"
            className="portfolio-cta-ring portfolio-cta-ring-two"
          />
          <div aria-hidden="true" className="portfolio-cta-glow" />

          <div className="relative z-10 grid min-w-0 gap-12 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-3xl min-w-0">
              <p className="mb-6 flex items-center gap-3 text-[9px] uppercase tracking-[0.28em] text-[#c8a995]">
                <span className="h-px w-8 bg-[#c8a995]" />
                Let’s create something meaningful
              </p>

              <h2 className="serif text-[clamp(2.5rem,6vw,5.8rem)] leading-[1.04] tracking-[-0.04em]">
                The next story
                <br />
                <span className="italic text-[#c8a995]">could be yours.</span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
                Tell us about your celebration. We would love to hear your story
                and create photographs and films you can return to for years to
                come.
              </p>
            </div>

            <div className="relative">
              <Link
                href="/booking"
                className="portfolio-cta-button group inline-flex min-h-14 w-full items-center justify-center gap-7 border border-[#e9e0d5]/45 px-7 py-4 text-[9px] uppercase tracking-[0.2em] text-[#f3eee7] transition-all duration-500 hover:border-[#e9e0d5] hover:bg-[#e9e0d5] hover:text-[#211914] sm:w-auto"
              >
                Make an enquiry
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-16 border-t border-white/15 pt-5">
            <p className="text-[8px] uppercase tracking-[0.24em] text-white/40">
              FotoIndia · Wedding Photographers & Filmmakers
            </p>
          </div>
        </PortfolioReveal>
      </section>
    </main>
  );
}

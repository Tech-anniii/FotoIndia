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

      <PortfolioHero />

      <PortfolioCollections />

      <section className="bg-[#e8e0d5] px-5 py-20 text-center md:py-28">
        <PortfolioReveal className="mx-auto max-w-4xl">
          <p className="text-[10px] uppercase tracking-[.3em] text-[var(--accent)]">
            For the days ahead
          </p>

          <h2 className="serif mx-auto mt-5 max-w-3xl text-4xl leading-tight md:text-6xl">
            Tell us what you're celebrating.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[var(--muted)]">
            Every celebration has a story. Let’s create something meaningful
            together.
          </p>

          <Link
            href="/booking"
            className="mt-9 inline-flex items-center justify-center border border-[#211d19] bg-[#211d19] px-8 py-4 text-[10px] uppercase tracking-[.2em] text-[#f3efe8] transition duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-[#211d19]"
          >
            Make an enquiry
          </Link>
        </PortfolioReveal>
      </section>
    </main>
  );
}

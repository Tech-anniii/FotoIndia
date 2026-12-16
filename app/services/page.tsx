
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ServicesGrid from "@/components/ServicesGrid";
import { businessInfo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Photography Services in Bengaluru | FotoIndia",
  description:
    "Explore FotoIndia's photography and videography services in Bengaluru, including weddings, pre-wedding shoots, maternity, birthdays and special events.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Photography & Videography Services | FotoIndia",
    description:
      "Discover photography and cinematic videography services by FotoIndia in Bengaluru.",
    url: `${businessInfo.websiteUrl}/services`,
    siteName: "FotoIndia",
    locale: "en_IN",
    type: "website",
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
      item: businessInfo.websiteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: `${businessInfo.websiteUrl}/services`,
    },
  ],
};

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbSchema} />

      <section className="relative overflow-hidden bg-[#211d19] px-5 pb-20 pt-28 text-[#f3efe8] sm:px-8 md:pb-28 md:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#a88965]/15 blur-[100px]"
        />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/"
            aria-label="Back to home"
            className="inline-flex min-h-11 min-w-11 items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/55 transition hover:text-white"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <div className="mt-16 max-w-4xl md:mt-20">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#c2a783] sm:text-xs">
              FotoIndia · Bengaluru
            </p>

            <h1 className="serif mt-6 text-5xl leading-[1.08] tracking-tight sm:text-6xl md:text-8xl">
              Every occasion
              <br />
              <span className="italic text-[#c2a783]">
                deserves its story.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
              From once-in-a-lifetime celebrations to the little moments
              worth remembering, explore our photography and videography
              services.
            </p>
          </div>

          <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-5 text-[9px] uppercase tracking-[0.2em] text-white/45 sm:text-[10px]">
            <span>Our services</span>
            <span>Photography · Films · Celebrations</span>
          </div>
        </div>
      </section>

      <section className="bg-[#fffdf9] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
              What we offer
            </p>

            <h2 className="serif mt-4 text-4xl leading-tight text-[#211d19] md:text-6xl">
              Find the right way to capture your moments.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
              Explore our complete collection of services. Select a
              category to discover more about the experience and coverage
              we offer.
            </p>
          </div>

          <ServicesGrid />
        </div>
      </section>

      <section className="bg-[#e9e0d5] px-5 py-20 text-center md:py-28">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
          Let&apos;s plan something memorable
        </p>

        <h2 className="serif mx-auto mt-5 max-w-3xl text-4xl leading-tight text-[#211d19] md:text-6xl">
          Tell us what you're celebrating.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--muted)]">
          Share your event details and let us help you plan the right
          photography experience.
        </p>

        <Link
          href="/booking"
          className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#211d19] px-8 text-sm text-white transition hover:bg-[#40362d]"
        >
          Make an enquiry
          <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}

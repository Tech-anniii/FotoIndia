import Link from "next/link";
import type { Metadata } from "next";
import { portfolioProjects } from "@/data/portfolio";
import JsonLd from "@/components/JsonLd";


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

export const metadata: Metadata = {
  title: "Photography Portfolio in Bengaluru",
  description:
    "Explore wedding, pre-wedding, maternity and event photography stories captured by FotoIndia in Bengaluru.",

  alternates: {
    canonical: "/portfolio",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://fotoindia.in/portfolio",
    siteName: "FotoIndia",
    title: "Photography Portfolio in Bengaluru | FotoIndia",
    description:
      "Discover wedding photography, pre-wedding shoots, maternity photography and event stories captured by FotoIndia.",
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
    description:
      "Explore wedding, pre-wedding and event photography by FotoIndia.",
    images: ["/images/hero.png"],
  },
};


export default function PortfolioPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="bg-[#1d1a17] py-28 text-white">
        <div className="container">

          <p className="text-sm uppercase tracking-[0.28em] text-white/60">
            Selected Work
          </p>

          <h1 className="serif mt-5 max-w-4xl text-5xl leading-tight md:text-7xl">
            Stories we&apos;ve captured.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Explore some of the celebrations, people and moments
            captured by FotoIndia across Bengaluru.
          </p>

        </div>
      </section>


      {/* Portfolio */}
      <section className="container py-24">

        <div className="grid gap-8 md:grid-cols-2">

          {portfolioProjects.map((project, index) => (

            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className={`group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] ${
                index === 0 ? "md:row-span-2" : ""
              }`}
            >

              {/* Image Placeholder */}
              <div
                className={`relative flex items-center justify-center overflow-hidden bg-[#ded6cb] ${
                  index === 0
                    ? "aspect-[4/5]"
                    : "aspect-[4/3]"
                }`}
              >

                <div className="px-8 text-center">

                  <p className="text-sm text-[var(--muted)]">
                    Image Placeholder
                  </p>

                  <p className="mt-2 text-xs text-[var(--muted)]">
                    {project.coverAlt}
                  </p>

                </div>

              </div>


              {/* Content */}
              <div className="p-7">

                <div className="flex items-center justify-between gap-4">

                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                    {project.category}
                  </p>

                  <span className="text-xs text-[var(--muted)]">
                    {project.year}
                  </span>

                </div>

                <h2 className="serif mt-3 text-3xl">
                  {project.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {project.description}
                </p>

                <span className="mt-5 inline-block text-sm font-medium">
                  View story →
                </span>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* CTA */}
      <section className="bg-[#e9e0d5] py-24">

        <div className="container text-center">

          <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">
            Your story could be next
          </p>

          <h2 className="serif mx-auto mt-4 max-w-3xl text-4xl md:text-6xl">
            Let&apos;s create something memorable.
          </h2>

          <Link
            href="/#contact"
            className="mt-8 inline-block rounded-full bg-[var(--foreground)] px-7 py-3 text-sm text-white"
          >
            Get a Quote
          </Link>

        </div>

      </section>

    </main>
  );
}
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import ServicesGrid from "@/components/ServicesGrid";
import GalleryGrid from "@/components/GalleryGrid";
import { businessInfo } from "@/lib/site";

import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Professional Photographers in Bengaluru | FotoIndia",

  description:
    "Looking for professional photographers in Bengaluru? FotoIndia offers wedding photography, pre-wedding shoots, event photography and cinematic videography.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Professional Photography & Videography in Bengaluru | FotoIndia",
    description:
      "Capture your special moments with FotoIndia. Explore wedding photography, pre-wedding shoots, event photography and videography services in Bengaluru.",
    url: "https://fotoindia.in/",
    siteName: "FotoIndia",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "FotoIndia professional photography and videography in Bengaluru",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Professional Photography in Bengaluru | FotoIndia",
    description:
      "Wedding photography, event photography and cinematic videography services in Bengaluru.",
    images: ["/images/hero.png"],
  },
};

export default function HomePage() {
  const businessId = `${businessInfo.websiteUrl}/#business`;
  const websiteId = `${businessInfo.websiteUrl}/#website`;

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId,
    name: businessInfo.name,
    url: businessInfo.websiteUrl,
    hasMap: businessInfo.googleMapsUrl,
    telephone: businessInfo.phone.e164,
    description:
      "Professional wedding photography, pre-wedding photography, event photography and videography services in Bengaluru.",

    address: {
      "@type": "PostalAddress",
      streetAddress: businessInfo.address.streetAddress,
      addressLocality: businessInfo.address.locality,
      addressRegion: businessInfo.address.region,
      postalCode: businessInfo.address.postalCode,
      addressCountry: businessInfo.address.country,
    },

    areaServed: {
      "@type": "City",
      name: "Bengaluru",
      containedInPlace: {
        "@type": "State",
        name: "Karnataka",
      },
    },

    serviceType: [
      "Wedding Photography",
      "Pre-Wedding Photography",
      "Maternity Photography",
      "Baby Shower Photography",
      "Birthday Photography",
      "Event Photography",
      "Videography",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: businessInfo.name,
    url: businessInfo.websiteUrl,
    publisher: {
      "@id": businessId,
    },
    inLanguage: "en-IN",
  };




  return (
    <main id="main-content" tabIndex={-1}>

      <JsonLd data={businessSchema} />
      <JsonLd data={websiteSchema} />

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden bg-black text-white">
        <Image
          src="/images/hero.png"
          alt="FotoIndia wedding photography in Bengaluru"
          fill
          preload
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-end px-6 pb-20 pt-32">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/70">
              Photography • Videography • Events
            </p>

            <h1 className="serif text-5xl leading-[0.95] sm:text-6xl md:text-8xl">
              We capture
              <br />
              moments that
              <br />
              <span className="italic">last forever.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/70 md:text-lg">
              FotoIndia creates memorable visual stories and unforgettable event
              experiences across Bengaluru.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="rounded-full border border-white/60 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Plan Your Event
              </Link>

              <Link
                href="#portfolio"
                className="rounded-full border border-white/60 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          <Stat value="10+" label="Years Experience" />
          <Stat value="1000+" label="Events Covered" />
          <Stat value="500+" label="Happy Clients" />
          <Stat value="24/7" label="Event Support" />
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-black/60">
              Selected Work
            </p>

            <h2 className="mt-3 text-4xl font-serif sm:text-5xl">
              Our Gallery
            </h2>

            <p className="mt-4 max-w-2xl text-black/60">
              A collection of moments captured by FotoIndia.
            </p>
          </div>

          <GalleryGrid featuredOnly />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-black/60">
              What We Do
            </p>

            <h2 className="mt-3 text-4xl font-serif sm:text-5xl">
              Photography & Videography in Bengaluru
            </h2>
          </div>

          <ServicesGrid />
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="bg-[#1d1a17] py-24 text-white">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">
                Selected Work
              </p>

              <h2 className="serif mt-3 text-4xl md:text-5xl">
                Stories we&apos;ve captured.
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex min-h-8 items-center text-sm text-white/70 hover:text-white"
            >
              View all work →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {portfolioProjects.slice(0, 4).map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group overflow-hidden rounded-2xl bg-white/10"
              >
                {/* Image Placeholder */}
                <div className="flex aspect-[3/4] items-center justify-center bg-white/10 p-6 text-center transition duration-500 group-hover:bg-white/15">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-white/70">
                      Image Placeholder
                    </p>

                    <p className="mt-3 text-sm text-white/70">
                      {project.coverAlt}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/70">
                    {project.category}
                  </p>

                  <h3 className="serif mt-2 text-2xl">{project.title}</h3>

                  <span className="mt-3 inline-block text-sm text-white/60">
                    View story →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="bg-[#171512] px-6 py-24 text-white md:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/70">
              About FotoIndia
            </p>

            <h2 className="serif mt-4 text-4xl md:text-6xl">
              More than photography.
              <br />
              We tell your story.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-white/65">
              Every event has its own energy, emotions and unforgettable
              moments. Our job is to preserve those moments through thoughtful
              photography, cinematic videography and professional event
              experiences.
            </p>

            <p className="mt-6 leading-8 text-white/65">
              Based in Vijayanagar, Bengaluru, FotoIndia photographs weddings,
              pre-wedding sessions, maternity and baby-shower celebrations,
              birthdays and events, with videography available for selected
              occasions.{" "}
              <Link
                href="#services"
                className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                Explore our services
              </Link>{" "}
              to find the right option for your plans.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#f5f2ed] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-black/60">
            Let&apos;s create something memorable
          </p>

          <h2 className="serif mt-4 text-5xl md:text-7xl">
            Planning something special?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-black/60">
            Tell us about your event and our team will get back to you with the
            right photography, videography or entertainment solution.
          </p>

          <div className="mt-9 flex justify-center gap-4">
            <a
              href={businessInfo.phone.telephoneUrl}
              className="rounded-full bg-black px-7 py-3.5 text-sm text-white"
            >
              Call Us
            </a>

            <a
              href={businessInfo.phone.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--control-border)] px-7 py-3.5 text-sm"
            >
              WhatsApp
            </a>
          </div>

          <p className="mt-8 text-sm leading-6 text-black/60">
            {businessInfo.address.full}
            <br />
            <a
              href={businessInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find FotoIndia on Google Maps (opens in a new tab)"
              className="mt-2 inline-block underline underline-offset-4 transition hover:text-black"
            >
              Find FotoIndia on Google Maps
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-r border-black/10 px-6 py-10 text-center last:border-r-0">
      <div className="serif text-3xl md:text-4xl">{value}</div>
      <div className="mt-2 text-xs uppercase tracking-wider text-black/60">
        {label}
      </div>
    </div>
  );
}

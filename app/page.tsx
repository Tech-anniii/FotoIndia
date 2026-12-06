import FeaturedHeroCarousel from "@/components/FeaturedHeroCarousel";
import type { Metadata } from "next";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import ServicesGrid from "@/components/ServicesGrid";
import { businessInfo } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import GalleryCarousel from "@/components/GalleryCarousel";
import Testimonials from "@/components/Testimonials";
import { ArrowRight, CalendarDays, ChevronDown, ExternalLink, MapPin, Phone } from "lucide-react";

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

      {/* HERO */}
      <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-[#171512] text-white md:min-h-screen">
        {/* Featured photography carousel */}
        <FeaturedHeroCarousel />

        {/* Dark overlay for readable text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#171512] via-[#171512]/45 to-black/15"
        />

        {/* Hero content */}
        <div className="container relative z-10 pb-28 pt-40 md:pb-32">
          <div className="max-w-5xl">
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-white/75 md:text-sm">
              Photography · Videography · Events
            </p>

            <h1 className="serif max-w-4xl text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-8xl">
              Every moment
              <br />
              has a story.
              <br />
              <span className="font-normal italic text-[#e8d6c2]">
                Let us capture yours.
              </span>
            </h1>

            <div className="mt-8 flex max-w-2xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-sm leading-7 text-white/75 md:text-base">
                Thoughtful photography and cinematic storytelling for weddings,
                celebrations and the moments worth remembering.
              </p>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  href="/booking"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#e8d6c2] px-7 text-sm font-medium text-[#1d1a17] transition hover:bg-white"
                >
                  <CalendarDays aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
                  Book a Session
                </Link>

                <Link
                  href="#services"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#f7f4ef] px-7 text-sm font-medium text-[#1d1a17] transition hover:bg-white"
                >
                  Explore services
                </Link>

                <Link
                  href="/portfolio"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-7 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  View our work
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-8 right-6 z-10 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60 md:flex">
          <span className="h-px w-10 bg-white/50" />
          Bengaluru, India
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#f7f4ef] px-5 py-20 md:py-28">
        <div className="container grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
              The FotoIndia approach
            </p>

            <h2 className="serif mt-5 max-w-md text-4xl leading-tight md:text-5xl">
              Moments pass.
              <br />
              Memories stay.
            </h2>
          </div>

          <div className="max-w-2xl md:justify-self-end">
            <p className="text-base leading-8 text-[var(--muted)] md:text-lg">
              The quiet emotions, the spontaneous laughter and the
              once-in-a-lifetime celebrations — every moment deserves to be
              remembered. We create photographs and films that help you
              experience those moments again.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="scroll-mt-24 bg-[#fffdf9] px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
                What we do
              </p>

              <h2 className="serif mt-4 max-w-2xl text-4xl leading-tight md:text-6xl">
                Photography for every chapter.
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-[var(--muted)]">
                From intimate celebrations to grand occasions, discover services
                designed around your moments.
              </p>
            </div>

            <Link
              href="/booking"
              className="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-[var(--accent)] transition hover:gap-5"
            >
              Discuss your event <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <ServicesGrid />
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="scroll-mt-24 bg-[#eee8df] px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
                A glimpse of our work
              </p>

              <h2 className="serif mt-4 text-4xl leading-tight md:text-6xl">
                Moments, preserved.
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-[var(--muted)]">
                A selection of celebrations, people and stories captured through
                our lens.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-[var(--accent)] transition hover:gap-5"
            >
              Explore the portfolio <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <GalleryCarousel featuredOnly />
        </div>
      </section>

      {/* PORTFOLIO */}
      <section
        id="portfolio"
        className="scroll-mt-24 bg-[#1d1a17] px-5 py-20 text-white sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/60">
                Selected stories
              </p>

              <h2 className="serif mt-4 max-w-2xl text-4xl leading-tight md:text-6xl">
                Every frame tells a story.
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center gap-3 text-sm text-white/75 transition hover:text-white"
            >
              View all stories <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioProjects.slice(0, 4).map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]"
              >
                <div className="flex aspect-[4/5] items-center justify-center bg-[#302a24] p-6 text-center">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/50">
                      Photography story
                    </p>

                    <p className="mt-3 text-sm leading-6 text-white/70">
                      {project.coverAlt}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#c9a98b]">
                    {project.category} · {project.year}
                  </p>

                  <h3 className="serif mt-3 text-2xl">{project.title}</h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/60">
                    {project.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm text-white/75 transition group-hover:gap-4">
                    View story <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 bg-[#f7f4ef] px-5 py-20 md:py-32"
      >
        <div className="container grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
              About FotoIndia
            </p>

            <h2 className="serif mt-5 max-w-xl text-4xl leading-tight md:text-6xl">
              More than photography.
              <br />
              <span className="italic">We tell your story.</span>
            </h2>
          </div>

          <div className="max-w-xl">
            <p className="text-base leading-8 text-[var(--muted)]">
              Every event has its own energy, emotions and unforgettable
              moments. Our job is to preserve those moments through thoughtful
              photography, cinematic videography and professional event
              experiences.
            </p>

            <p className="mt-6 text-base leading-8 text-[var(--muted)]">
              Based in Vijayanagar, Bengaluru, FotoIndia photographs weddings,
              pre-wedding sessions, maternity and baby-shower celebrations,
              birthdays and events, with videography available for selected
              occasions.
            </p>

            <Link
              href="/#services"
              className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-[var(--accent)] pb-1 text-sm font-medium text-[var(--accent)] transition hover:gap-5"
            >
              Discover what we offer <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 bg-[#f7f4ef] px-5 py-20 sm:px-8 md:py-28 lg:px-12"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
              Frequently asked questions
            </p>

            <h2 className="serif mt-4 max-w-md text-4xl leading-tight md:text-5xl">
              A few things you might want to know.
            </h2>

            <p className="mt-5 max-w-md leading-7 text-[var(--muted)]">
              Have another question about your photography requirements? Get in
              touch with our team and we'll be happy to help.
            </p>

            <Link
              href="/booking"
              className="mt-7 inline-flex min-h-11 items-center gap-3 border-b border-[var(--accent)] pb-1 text-sm font-medium text-[var(--accent)] transition hover:gap-5"
            >
              Ask us about your event <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="divide-y divide-[#d9d0c5] border-y border-[#d9d0c5]">
            {[
              {
                question: "What photography services does FotoIndia offer?",
                answer:
                  "FotoIndia offers wedding, pre-wedding, maternity, baby shower, birthday and event photography. Videography is also available for selected occasions.",
              },
              {
                question: "How can I book a photography session?",
                answer:
                  "You can submit an enquiry through our booking form with your contact details, selected service and event information. Our team will get in touch to discuss your requirements.",
              },
              {
                question: "How much do photography packages cost?",
                answer:
                  "Pricing depends on the type of event, coverage requirements and package details. Share your requirements with us so our team can discuss a suitable option.",
              },
              {
                question: "How early should I book?",
                answer:
                  "We recommend contacting us as early as possible, especially for weddings and important celebrations. Availability can be discussed with our team.",
              },
              {
                question: "Does FotoIndia cover events outside Bengaluru?",
                answer:
                  "FotoIndia is based in Bengaluru, Karnataka. Please contact our team with your event location to discuss travel and availability.",
              },
            ].map((item) => (
              <details key={item.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-medium text-[#211a15] marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--accent)] transition-transform group-open:rotate-180" strokeWidth={1.75} />
                </summary>

                <p className="mt-4 max-w-2xl pr-8 text-sm leading-7 text-[var(--muted)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 bg-[#e9e0d5] px-5 py-24 md:py-32"
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Your story starts here
          </p>

          <h2 className="serif mt-5 text-4xl leading-tight md:text-7xl">
            Have a moment worth capturing?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Tell us about your celebration, photography needs or upcoming event.
            We would love to hear what you are planning.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              href="/booking"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d1a17] px-8 text-sm font-medium text-white transition hover:bg-[#40362d]"
            >
              <CalendarDays aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
              Book a Session
            </Link>
            <a
              href={businessInfo.phone.telephoneUrl}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d1a17] px-8 text-sm font-medium text-white transition hover:bg-[#40362d]"
            >
              <Phone aria-hidden="true" className="mr-2 h-4 w-4" strokeWidth={1.75} />
              Call FotoIndia
            </a>

            <a
              href={businessInfo.phone.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--control-border)] px-8 text-sm font-medium bg-[#398231] text-white transition hover:bg-[#398231]/40"
            >
              WhatsApp us
            </a>
          </div>

          <div className="mt-10 text-sm leading-7 text-[var(--muted)]">
            <p className="inline-flex items-start justify-center"><MapPin aria-hidden="true" className="mr-2 mt-1 h-4 w-4 shrink-0" strokeWidth={1.75} />{businessInfo.address.full}</p>

            <a
              href={businessInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find FotoIndia on Google Maps (opens in a new tab)"
              className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4 transition hover:text-[#1d1a17]"
            >
              Find us on Google Maps <ExternalLink aria-hidden="true" className="ml-2 h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

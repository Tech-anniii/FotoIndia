import FeaturedHeroCarousel from "@/components/FeaturedHeroCarousel";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import ServicesGrid from "@/components/ServicesGrid";
import { businessInfo } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Testimonials from "@/components/Testimonials";
import { Header } from "@/components/Header";
import HomeGalleryFeature from "@/components/HomeGalleryFeature";
import ServicesSection from "@/components/ServiceSection";
import HeroSection from "@/components/HeroSection";


import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ExternalLink,
  MapPin,
  Phone,
} from "lucide-react";
import Introduction from "@/components/Introduction";
import AlbumsFilmsSection from "@/components/AlbumsFilmsSection";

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
    email: businessInfo.email,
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
      <HeroSection />



      <Header belowHero />

      {/* INTRODUCTION */}
      <Introduction />

      {/* ALBUMS AND FILMS */}
      <AlbumsFilmsSection />

      {/* SERVICES */}
      <ServicesSection>
        <ServicesGrid featuredOnly />
      </ServicesSection>

      {/* GALLERY */}
      <HomeGalleryFeature />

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
              Discover what we offer{" "}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4"
                strokeWidth={1.75}
              />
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
              Ask us about your event{" "}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4"
                strokeWidth={1.75}
              />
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
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[var(--accent)] transition-transform group-open:rotate-180"
                    strokeWidth={1.75}
                  />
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
              <CalendarDays
                aria-hidden="true"
                className="mr-2 h-4 w-4"
                strokeWidth={1.75}
              />
              Book a Session
            </Link>
            <a
              href={businessInfo.phone.telephoneUrl}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1d1a17] px-8 text-sm font-medium text-white transition hover:bg-[#40362d]"
            >
              <Phone
                aria-hidden="true"
                className="mr-2 h-4 w-4"
                strokeWidth={1.75}
              />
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
            <p className="inline-flex items-start justify-center">
              <MapPin
                aria-hidden="true"
                className="mr-2 mt-1 h-4 w-4 shrink-0"
                strokeWidth={1.75}
              />
              {businessInfo.address.full}
            </p>

            <a
              href={businessInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find FotoIndia on Google Maps (opens in a new tab)"
              className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4 transition hover:text-[#1d1a17]"
            >
              Find us on Google Maps{" "}
              <ExternalLink
                aria-hidden="true"
                className="ml-2 h-4 w-4"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

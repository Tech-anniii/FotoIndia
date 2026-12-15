import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { businessInfo } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { getGallery } from "@/lib/supabase/gallery";
import { createClient } from "@/lib/supabase/server";
import AboutHeroCarousel from "@/components/AboutHeroCarousel";
import { getAboutPageMedia } from "@/lib/supabase/about-page-media";
import { getAboutTeamMembers } from "@/lib/supabase/about-team";
import GetToKnowUs from "@/components/about/GetToKnowUs";

const principles = [
  {
    number: "01",
    title: "Authenticity",
    description:
      "We capture genuine emotions and unscripted moments instead of turning every celebration into a staged performance.",
  },
  {
    number: "02",
    title: "Personal connection",
    description:
      "We take time to understand every celebration, the people involved and the memories that matter most.",
  },
  {
    number: "03",
    title: "Lasting memories",
    description:
      "We create photographs and films that let you relive the feeling of your special day for years to come.",
  },
];

export const metadata: Metadata = {
  title: "About FotoIndia | Wedding Photographers & Filmmakers in Bengaluru",
  description:
    "Discover FotoIndia's approach to wedding photography, cinematic films and meaningful celebrations in Bengaluru.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About FotoIndia | Photography & Films",
    description:
      "Get to know FotoIndia and our approach to capturing meaningful moments through photography and films.",
    url: "https://fotoindia.in/about",
    siteName: "FotoIndia",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "FotoIndia Photography & Films",
      },
    ],
  },
};

export default async function AboutPage() {
  const supabase = await createClient();

  const [gallery, aboutMedia, teamMembers] = await Promise.all([
    getGallery(supabase),
    getAboutPageMedia(supabase),
    getAboutTeamMembers(supabase),
  ]);

  const aboutImages = gallery
    .filter((item) => item.image)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  const heroImage = aboutImages[0]?.image || "/images/hero.png";

  const passionImage =
    aboutMedia.intro.imageUrl || aboutImages[1]?.image || heroImage;

  const weddingImage = aboutImages[2]?.image || heroImage;
  const albumImage = aboutImages[3]?.image || passionImage;
  const filmImage = aboutImages[4]?.image || weddingImage;

  const heroAlt = aboutImages[0]?.alt || "FotoIndia photography and films";

  const passionAlt = aboutMedia.intro.altText || aboutImages[1]?.alt || heroAlt;

  const weddingAlt =
    aboutImages[2]?.alt || "FotoIndia wedding photography portfolio";

  const albumAlt = aboutImages[3]?.alt || "FotoIndia couple photography albums";

  const filmAlt = aboutImages[4]?.alt || "FotoIndia cinematic wedding films";

  const configuredHeroSlides = [
    aboutMedia.hero_1,
    aboutMedia.hero_2,
    aboutMedia.hero_3,
    aboutMedia.hero_4,
    aboutMedia.hero_5,
  ]
    .filter((item) => item.imageUrl)
    .map((item) => ({
      src: item.imageUrl,
      alt: item.altText || "FotoIndia photography",
    }));

  const heroSlides =
    configuredHeroSlides.length > 0
      ? configuredHeroSlides
      : aboutImages.slice(0, 5).map((item) => ({
          src: item.image,
          alt: item.alt || "FotoIndia photography",
        }));

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About FotoIndia",
    url: `${businessInfo.websiteUrl}/about`,
    description:
      "Learn about FotoIndia, its photography and videography services in Bengaluru.",
    mainEntity: {
      "@type": "ProfessionalService",
      name: businessInfo.name,
      url: businessInfo.websiteUrl,
      telephone: businessInfo.phone.e164,
      email: businessInfo.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: businessInfo.address.streetAddress,
        addressLocality: businessInfo.address.locality,
        addressRegion: businessInfo.address.region,
        postalCode: businessInfo.address.postalCode,
        addressCountry: businessInfo.address.country,
      },
    },
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-[#f5eee8] text-[#392b24]"
    >
      <JsonLd data={aboutSchema} />

      {/* 1. CINEMATIC HERO CAROUSEL */}
      <AboutHeroCarousel images={heroSlides} />

      {/* 2. ABOUT FOTOINDIA */}
      <section className="bg-[#f1e9e1] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-5xl">
          {/* Editorial heading */}
          <div className="mb-12 text-center">
            <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#9b795c]">
              Unscripted Moments
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#392b24] sm:text-5xl">
              Your Wedding,
              <br />
              <span className="italic">Our Passion</span>
            </h2>
          </div>

          {/* Three team members */}
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-7">
            {teamMembers.map((member, index) => (
              <article key={member.memberKey} className="text-center">
                <div className="relative mx-auto mb-5 aspect-[4/5] w-full max-w-[220px] overflow-hidden bg-[#e4d9ce]">
                  {member.imageUrl ? (
                    <Image
                      src={member.imageUrl}
                      alt={
                        member.altText || member.name || "FotoIndia team member"
                      }
                      fill
                      sizes="(max-width: 640px) 80vw, 220px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center px-4 text-xs text-[#79695d]">
                      Upload team member photo from Admin
                    </div>
                  )}
                </div>


                <h3 className="font-serif text-xl text-[#392b24]">
                  {member.name || "Creative Team"}
                </h3>

                {member.introduction && (
                  <p className="mx-auto mt-3 max-w-[280px] text-xs leading-6 text-[#79695d]">
                    {member.introduction}
                  </p>
                )}

                {member.portfolioUrl && (
                  <Link
                    href={member.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 border-b border-[#9b795c] pb-1 text-[9px] uppercase tracking-[0.16em] text-[#594437] transition hover:text-[#9b795c]"
                  >
                    View Portfolio
                    <ArrowRight size={12} />
                  </Link>
                )}
              </article>
            ))}
          </div>

          {/* Separate landscape team photograph */}
          {aboutMedia.team_image.imageUrl && (
            <div className="mx-auto mt-16 max-w-4xl sm:mt-20">
              <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#e4d9ce]">
                <Image
                  src={aboutMedia.team_image.imageUrl}
                  alt={
                    aboutMedia.team_image.altText ||
                    "FotoIndia photography team together"
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. CORE BELIEFS & Q&A (CLIENT COMPONENT) */}
      <section className="relative overflow-hidden bg-[#f1e9e1] px-5 py-24 sm:px-8 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#9b795c]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#9d7755]">
                What makes us different
              </p>

              <h2 className="serif mt-7 text-5xl leading-[1.12] sm:text-6xl md:text-7xl">
                Our work.
                <br />
                Our purpose.
                <br />
                <span className="italic text-[#ad7543]">Your memories.</span>
              </h2>

              <p className="mt-8 max-w-md text-sm leading-8 text-[#804614]">
                Great photography is not only about what the camera sees. It is
                about understanding the people, emotions and stories behind
                every frame.
              </p>
            </div>

            <div className="border-t border-[#c2a58b]/30">
              {principles.map((item) => (
                <article
                  key={item.number}
                  className="grid gap-4 border-b border-[#c2a58b]/30 py-8 sm:grid-cols-[70px_1fr]"
                >
                  <div>
                    <p className="text-xs tracking-[0.2em] text-[#c2a58b]">
                      {item.number}
                    </p>

                    <h3 className="serif text-3xl sm:text-4xl">{item.title}</h3>

                    <p className="mt-4 max-w-lg text-sm leading-8 text-[#c76a19]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. IMAGE-LED STORYTELLING */}
      <section className="overflow-hidden bg-[#f1e9e1] px-5 py-24 sm:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em]">
                The art of storytelling
              </p>

              <h2 className="serif mt-6 max-w-3xl text-5xl leading-[1.1] sm:text-6xl md:text-7xl">
                Moments that
                <br />
                become
                <span className="italic"> memories.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 md:justify-self-end">
              The quiet glances, the joyful celebrations, the little details and
              the emotions in between. These are the moments that make every
              story unique.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <div className="group relative aspect-[5/4] overflow-hidden bg-[#e3d6c9]">
                <Image
                  src={weddingImage}
                  alt={weddingAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              <p className="mt-4 text-[9px] uppercase tracking-[0.25em]">
                Love · Celebration · Emotion
              </p>
            </div>

            <div className="md:col-span-5 md:mt-28">
              <div className="group relative aspect-[4/5] overflow-hidden bg-[#e3d6c9]">
                <Image
                  src={passionImage}
                  alt={passionAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              <p className="mt-4 text-[9px] uppercase tracking-[0.25em]">
                Every frame, a feeling
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE STORYTELLING PROCESS */}
      <section className="relative overflow-hidden bg-[#fffdf9] px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#987b65]">
              Behind every frame
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#30231d] md:text-6xl">
              Every celebration has a story.
              <span className="italic text-[#987b65]"> We capture it.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#76665b] md:text-base">
              From the first conversation to the final photographs, we focus on
              the moments, emotions and details that make your celebration
              yours.
            </p>
          </div>

          <div className="grid gap-14 md:grid-cols-3 md:gap-8">
            {[
              {
                title: "Before the celebration",
                description:
                  "We understand your vision, get to know your story and plan the details that matter to you.",
                image: passionImage,
                alt: passionAlt,
              },
              {
                title: "In the moment",
                description:
                  "We capture the emotions, candid interactions and little details as your celebration unfolds.",
                image: weddingImage,
                alt: weddingAlt,
              },
              {
                title: "Memories to keep",
                description:
                  "Your photographs and films become a collection of moments you can revisit for years.",
                image: albumImage,
                alt: "FotoIndia couple photography album",
              },
            ].map((item, index) => (
              <article key={`story-${index}`} className="group">
                <div className="relative mb-7 aspect-[4/5] overflow-hidden bg-[#eee8df]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <h3 className="font-serif text-2xl text-[#30231d]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#76665b]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CINEMATIC FILM EXPERIENCE */}
      <GetToKnowUs />

      {/* 7. EDITORIAL PORTFOLIO SHOWCASE */}
      <section className="overflow-hidden bg-[#f1e9e1] px-5 py-24 sm:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#987b65]">
                A glimpse of our world
              </p>

              <h2 className="serif mt-6 max-w-3xl text-5xl leading-[1.08] text-[#30231d] sm:text-6xl md:text-7xl">
                Stories worth
                <br />
                <span className="italic text-[#987b65]">remembering.</span>
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="group inline-flex min-h-12 w-fit items-center gap-4 border-b border-[#987b65] pb-2 text-xs uppercase tracking-[0.16em] text-[#795c45] transition-colors hover:text-[#30231d]"
            >
              Explore our portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </div>

          <div className="grid items-start gap-12 md:grid-cols-12 md:gap-6">
            {/* Wedding Stories */}
            <Link href="/portfolio" className="group block md:col-span-7">
              <div className="relative aspect-[5/4] overflow-hidden bg-[#d9cbbd]">
                <Image
                  src={weddingImage}
                  alt={weddingAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.25em] text-white/90">
                  01 / Celebrations
                </span>

                <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8">
                  <p className="serif text-3xl md:text-4xl">Wedding Stories</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/75">
                    Love · Celebration · Memories
                  </p>
                </div>

                <span className="absolute bottom-8 right-8 hidden h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-[#30231d] md:flex">
                  <ArrowRight size={18} />
                </span>
              </div>
            </Link>

            {/* Couple Albums */}
            <Link href="/albums" className="group block md:col-span-5 md:mt-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#d9cbbd]">
                <Image
                  src={albumImage}
                  alt={albumAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.25em] text-white/90">
                  02 / Togetherness
                </span>

                <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8">
                  <p className="serif text-3xl md:text-4xl">Couple Albums</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/75">
                    Personal · Intimate · Timeless
                  </p>
                </div>

                <span className="absolute bottom-8 right-8 hidden h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-[#30231d] md:flex">
                  <ArrowRight size={18} />
                </span>
              </div>
            </Link>

            {/* Films */}
            <Link
              href="/films"
              className="group block md:col-span-7 md:col-start-4"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#d9cbbd]">
                <Image
                  src={filmImage}
                  alt={filmAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />

                <span className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.25em] text-white/90">
                  03 / Moving Memories
                </span>

                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white md:bottom-8 md:left-8">
                  <div>
                    <p className="serif text-3xl md:text-4xl">
                      Films &amp; Cinema
                    </p>
                    <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/75">
                      Motion · Emotion · Storytelling
                    </p>
                  </div>

                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-[#30231d]">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

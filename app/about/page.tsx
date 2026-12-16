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
import type { AboutTeamMember } from "@/lib/supabase/about-team";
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

const EMPTY_ABOUT_MEDIA: Awaited<ReturnType<typeof getAboutPageMedia>> = {
  intro: { imageUrl: "", altText: "" },
  hero_1: { imageUrl: "", altText: "" },
  hero_2: { imageUrl: "", altText: "" },
  hero_3: { imageUrl: "", altText: "" },
  hero_4: { imageUrl: "", altText: "" },
  hero_5: { imageUrl: "", altText: "" },
  team_image: { imageUrl: "", altText: "" },
};

const EMPTY_TEAM_MEMBERS: AboutTeamMember[] = [
  "member_1",
  "member_2",
  "member_3",
].map((memberKey) => ({
  memberKey: memberKey as AboutTeamMember["memberKey"],
  name: "",
  imageUrl: "",
  altText: "",
  introduction: "",
  portfolioUrl: "",
}));

function hasProfileContent(member: AboutTeamMember) {
  return Boolean(
    member.name.trim() ||
      member.imageUrl.trim() ||
      member.introduction.trim() ||
      member.portfolioUrl.trim(),
  );
}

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

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  let gallery: Awaited<ReturnType<typeof getGallery>> = [];
  let aboutMedia: Awaited<ReturnType<typeof getAboutPageMedia>> =
    EMPTY_ABOUT_MEDIA;
  let teamMembers: AboutTeamMember[] = EMPTY_TEAM_MEMBERS;

  try {
    const supabase = await createClient();
    const [galleryResult, mediaResult, teamResult] = await Promise.allSettled([
      getGallery(supabase),
      getAboutPageMedia(supabase),
      getAboutTeamMembers(supabase),
    ]);

    if (galleryResult.status === "fulfilled") {
      gallery = galleryResult.value;
    } else {
      console.error("Unable to load About page gallery content.", galleryResult.reason);
    }

    if (mediaResult.status === "fulfilled") {
      aboutMedia = mediaResult.value;
    } else {
      console.error("Unable to load About page media.", mediaResult.reason);
    }

    if (teamResult.status === "fulfilled") {
      teamMembers = teamResult.value;
    } else {
      console.error("Unable to load About page team members.", teamResult.reason);
    }
  } catch (error) {
    console.error("Unable to initialize About page content.", error);
  }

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

  const mainOwner = teamMembers.find(
    (member) => member.memberKey === "member_1",
  );

  const coOwners = (["member_2", "member_3"] as const)
    .map((memberKey) =>
      teamMembers.find((member) => member.memberKey === memberKey),
    )
    .filter(
      (member): member is AboutTeamMember =>
        member !== undefined && hasProfileContent(member),
    );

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
      className="bg-[#f5eee8] text-[#1d1a17]"
    >
      <JsonLd data={aboutSchema} />

      {/* 1. CINEMATIC HERO CAROUSEL */}
      <AboutHeroCarousel images={heroSlides} />

      {/* 2. ABOUT FOTOINDIA */}
      <section className="relative overflow-hidden bg-[#e9e0d5] px-5 py-24 text-[#1d1a17] sm:px-8 md:py-32">
        <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[var(--accent)]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="mb-16 grid gap-6 md:mb-20 md:grid-cols-2 md:items-end">
            <div>
              <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--muted)]">
                The people behind FotoIndia
              </p>

              <h2 className="max-w-2xl font-serif text-5xl leading-[1.08] sm:text-6xl md:text-7xl">
                A team driven
                <br />
                by <span className="italic text-[var(--accent)]">stories.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-[var(--muted)] md:justify-self-end md:text-base">
              Behind every photograph is a team that cares about the people,
              emotions and little details that make every celebration unique.
              Get to know the people who bring your stories to life.
            </p>
          </div>

          {/* Main owner */}
          {mainOwner && hasProfileContent(mainOwner) && (
            <article className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-6">
                <div className="group relative mx-auto aspect-[4/5] max-h-[600px] overflow-hidden bg-[#f5eee8] md:mx-0">
                  {mainOwner.imageUrl ? (
                    <Image
                      src={mainOwner.imageUrl}
                      alt={
                        mainOwner.altText ||
                        mainOwner.name ||
                        "FotoIndia team portrait"
                      }
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center px-6 text-center text-sm text-[var(--muted)]">
                      Portrait coming soon
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-6 md:pl-5">
                <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">
                  The vision behind the lens
                </p>

                <h3 className="break-words font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                  {mainOwner.name || "FotoIndia"}
                </h3>

                <div className="my-7 h-px w-16 bg-[var(--accent)]" />

                {mainOwner.introduction && (
                  <p className="max-w-lg whitespace-pre-line text-sm leading-8 text-[var(--muted)] sm:text-base">
                    {mainOwner.introduction}
                  </p>
                )}

                {mainOwner.portfolioUrl && (
                  <Link
                    href={mainOwner.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-8 inline-flex min-h-12 items-center gap-4 border-b border-[var(--accent)] pb-2 text-[10px] uppercase tracking-[0.2em] text-[#1d1a17] transition-colors hover:text-[var(--accent)]"
                  >
                    View Portfolio
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
                  </Link>
                )}
              </div>
            </article>
          )}

          {/* Co-owners */}
          {coOwners.length > 0 && (
            <div className="mt-24 border-t border-[#1d1a17]/15 pt-12 md:mt-22 md:pt-16">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[var(--muted)]">
                    The creative partnership
                  </p>
                </div>

                <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
                  Different perspectives, one shared passion for creating
                  photographs and films that last a lifetime.
                </p>
              </div>

              <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
                {coOwners.map((member) => (
                  <article
                    key={member.memberKey}
                    className="group grid grid-cols-1 items-center gap-6 sm:grid-cols-[0.8fr_1fr] sm:gap-7"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#f5eee8]">
                      {member.imageUrl ? (
                        <Image
                          src={member.imageUrl}
                          alt={
                            member.altText ||
                            member.name ||
                            "FotoIndia team portrait"
                          }
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 35vw, 22vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center px-4 text-center text-xs text-[var(--muted)]">
                          Portrait coming soon
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="break-words font-serif text-2xl leading-tight sm:text-3xl">
                        {member.name || "Creative Partner"}
                      </h4>

                      {member.introduction && (
                        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[var(--muted)]">
                          {member.introduction}
                        </p>
                      )}

                      {member.portfolioUrl && (
                        <Link
                          href={member.portfolioUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link mt-5 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-[#1d1a17] transition-colors hover:text-[var(--accent)]"
                        >
                          View Portfolio
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Full team photograph */}
          {aboutMedia.team_image.imageUrl && (
            <div className="mt-24 md:mt-32">
              <div className="mb-6 flex items-center justify-between gap-4">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--muted)]">
                  One team. Countless stories.
                </p>
                <span className="h-px flex-1 bg-[#1d1a17]/15" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
                  FotoIndia
                </span>
              </div>

              <div className="group relative aspect-[4/3] min-h-[220px] overflow-hidden bg-[#f5eee8] sm:aspect-[16/7] sm:min-h-[320px]">
                <Image
                  src={aboutMedia.team_image.imageUrl}
                  alt={
                    aboutMedia.team_image.altText ||
                    "FotoIndia photography team"
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. CORE BELIEFS & Q&A (CLIENT COMPONENT) */}
      <section className="relative overflow-hidden bg-[#f5eee8] px-5 py-24 text-[#1d1a17] sm:px-8 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[var(--accent)]/[0.06] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[var(--accent)]">
                What makes us different
              </p>

              <h2 className="serif mt-7 text-5xl leading-[1.12] sm:text-6xl md:text-7xl">
                Our work.
                <br />
                Our purpose.
                <br />
                <span className="italic text-[var(--accent)]">Your memories.</span>
              </h2>

              <p className="mt-8 max-w-md text-sm leading-8 text-[var(--muted)]">
                Great photography is not only about what the camera sees. It is
                about understanding the people, emotions and stories behind
                every frame.
              </p>
            </div>

            <div className="border-t border-[#1d1a17]/15">
              {principles.map((item) => (
                <article
                  key={item.number}
                  className="grid gap-4 border-b border-[#1d1a17]/15 py-8 sm:grid-cols-[70px_1fr]"
                >
                  <div>
                    <p className="text-xs tracking-[0.2em] text-[var(--accent)]">
                      {item.number}
                    </p>

                    <h3 className="serif text-3xl text-[#1d1a17] sm:text-4xl">{item.title}</h3>

                    <p className="mt-4 max-w-lg text-sm leading-8 text-[var(--muted)]">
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
      <section className="overflow-hidden bg-[#e9e0d5] px-5 py-24 text-[#1d1a17] sm:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[1fr_0.7fr] md:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
                The art of storytelling
              </p>

              <h2 className="serif mt-6 max-w-3xl text-5xl leading-[1.1] sm:text-6xl md:text-7xl">
                Moments that
                <br />
                become
                <span className="italic text-[var(--accent)]"> memories.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-[var(--muted)] md:justify-self-end">
              The quiet glances, the joyful celebrations, the little details and
              the emotions in between. These are the moments that make every
              story unique.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <div className="group relative aspect-[5/4] overflow-hidden bg-[#f5eee8]">
                <Image
                  src={weddingImage}
                  alt={weddingAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <p className="mt-4 text-[9px] uppercase tracking-[0.25em] text-[var(--muted)]">
                Love · Celebration · Emotion
              </p>
            </div>

            <div className="md:col-span-5 md:mt-28">
              <div className="group relative aspect-[4/5] overflow-hidden bg-[#f5eee8]">
                <Image
                  src={passionImage}
                  alt={passionAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <p className="mt-4 text-[9px] uppercase tracking-[0.25em] text-[var(--muted)]">
                Every frame, a feeling
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE STORYTELLING PROCESS */}
      <section className="relative overflow-hidden bg-[#f5eee8] px-5 py-24 text-[#1d1a17] md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
              Behind every frame
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#1d1a17] md:text-6xl">
              Every celebration has a story.
              <span className="italic text-[var(--accent)]"> We capture it.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] md:text-base">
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
            ].map((item) => (
              <article key={item.title} className="group">
                <div className="relative mb-7 aspect-[4/5] overflow-hidden bg-[#e9e0d5]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <h3 className="font-serif text-2xl text-[#1d1a17]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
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
      <section className="overflow-hidden bg-[#e9e0d5] px-5 py-24 text-[#1d1a17] sm:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--accent)]">
                A glimpse of our world
              </p>

              <h2 className="serif mt-6 max-w-3xl text-5xl leading-[1.08] sm:text-6xl md:text-7xl">
                Stories worth
                <br />
                <span className="italic text-[var(--accent)]">remembering.</span>
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="group inline-flex min-h-12 w-fit items-center gap-4 border-b border-[var(--accent)]/60 pb-2 text-xs uppercase tracking-[0.16em] text-[var(--accent)] transition-colors hover:border-[#398231] hover:text-[#398231]"
            >
              Explore our portfolio
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
          </div>

          <div className="grid items-start gap-12 md:grid-cols-12 md:gap-6">
            {/* Wedding Stories */}
            <Link href="/portfolio" aria-label="Explore Wedding Stories in the portfolio" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:col-span-7">
              <div className="relative aspect-[5/4] overflow-hidden bg-[#f5eee8]">
                <Image
                  src={weddingImage}
                  alt={weddingAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1d1a17]/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.25em] text-white/90">
                  01 / Celebrations
                </span>

                <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8">
                  <p className="serif text-3xl md:text-4xl">Wedding Stories</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/75">
                    Love · Celebration · Memories
                  </p>
                </div>

                <span aria-hidden="true" className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-[#1d1a17] sm:bottom-8 sm:right-8">
                  <ArrowRight size={18} />
                </span>
              </div>
            </Link>

            {/* Couple Albums */}
            <Link href="/albums" aria-label="Explore Couple Albums" className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:col-span-5 md:mt-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f5eee8]">
                <Image
                  src={albumImage}
                  alt={albumAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1d1a17]/65 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="absolute left-6 top-6 text-[10px] uppercase tracking-[0.25em] text-white/90">
                  02 / Togetherness
                </span>

                <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8">
                  <p className="serif text-3xl md:text-4xl">Couple Albums</p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/75">
                    Personal · Intimate · Timeless
                  </p>
                </div>

                <span aria-hidden="true" className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-[#1d1a17] sm:bottom-8 sm:right-8">
                  <ArrowRight size={18} />
                </span>
              </div>
            </Link>

            {/* Films */}
            <Link
              href="/films"
              aria-label="Explore Films and Cinema"
              className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:col-span-7 md:col-start-4"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#f5eee8]">
                <Image
                  src={filmImage}
                  alt={filmAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1d1a17]/70 via-transparent to-transparent opacity-90" />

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

                  <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:rotate-[-45deg] group-hover:bg-white group-hover:text-[#1d1a17]">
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

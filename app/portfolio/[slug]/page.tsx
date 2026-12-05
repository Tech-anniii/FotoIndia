import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getPortfolioProject, portfolioProjects } from "@/data/portfolio";

import JsonLd from "@/components/JsonLd";
export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const project = getPortfolioProject(slug);

  if (!project) {
    return {
      title: "Portfolio Project Not Found",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const pageUrl = `https://fotoindia.in/portfolio/${project.slug}`;
  const imageUrl = "/images/hero.png";

  return {
    title: `${project.title} Photography in Bengaluru`,
    description: project.description,

    alternates: {
      canonical: `/portfolio/${project.slug}`,
    },

    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "FotoIndia",
      url: pageUrl,
      title: `${project.title} | FotoIndia`,
      description: project.description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} - FotoIndia`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${project.title} | FotoIndia`,
      description: project.description,
      images: [imageUrl],
    },
  };
}


export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = getPortfolioProject(slug);

  if (!project) {
    notFound();
  }

  const projectUrl = `https://fotoindia.in/portfolio/${project.slug}`;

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
    {
      "@type": "ListItem",
      position: 3,
      name: project.title,
      item: projectUrl,
    },
  ],
};

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbSchema} />
      {/* Hero */}
      <section className="bg-[#1d1a17] py-24 text-white">
        <div className="container max-w-6xl">
          <Link
            href="/portfolio"
            className="text-sm text-white/60 hover:text-white"
          >
            ← Back to portfolio
          </Link>

          <div className="mt-14">
            <p className="text-sm uppercase tracking-[0.28em] text-white/60">
              {project.category}
            </p>

            <h1 className="serif mt-5 max-w-5xl text-5xl leading-tight md:text-7xl">
              {project.title}
            </h1>

            <div className="mt-7 flex flex-wrap gap-6 text-sm text-white/60">
              <span>
                <span aria-hidden="true">📍</span> {project.location}
              </span>

              <span>{project.year}</span>
            </div>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container py-24">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">
            Gallery
          </p>

          <h2 className="serif mt-3 text-4xl md:text-5xl">
            Moments from this story.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {project.images.map((image, index) => (
            <div
              key={`${project.slug}-${index}`}
              className={`flex items-center justify-center overflow-hidden rounded-3xl bg-[#ded6cb] ${
                index === 0 ? "md:row-span-2 md:min-h-[760px]" : "min-h-[360px]"
              }`}
            >
              <div className="px-8 text-center">
                <p className="text-sm text-[var(--muted)]">
                  Image Placeholder {index + 1}
                </p>

                <p className="mt-2 text-xs leading-5 text-[var(--muted)]">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Story */}
      <section className="bg-[#f0e9e0] py-24">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">
              The Story
            </p>

            <h2 className="serif mt-4 text-4xl md:text-5xl">
              Every frame tells something.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-[var(--muted)]">
              {project.description}
            </p>

            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
              At FotoIndia, we focus on capturing genuine emotions and the small
              details that make every celebration unique.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1d1a17] py-28 text-white">
        <div className="container text-center">
          <p className="text-sm uppercase tracking-[0.24em] text-white/50">
            Create your own story
          </p>

          <h2 className="serif mx-auto mt-5 max-w-4xl text-4xl md:text-6xl">
            Planning something special?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-white/60">
            Tell us about your event and let&apos;s create photographs you will
            remember for years.
          </p>

          <Link
            href="/#contact"
            className="mt-8 inline-block rounded-full bg-white px-7 py-3 text-sm text-black"
          >
            Contact FotoIndia
          </Link>
        </div>
      </section>
    </main>
  );
}

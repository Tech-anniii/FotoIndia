
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";

import JsonLd from "@/components/JsonLd";
import { businessInfo } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import { getPublishedBlogPosts } from "@/lib/supabase/blog";
import { isOptimizablePublicImage } from "@/lib/public-service-image";

export const metadata: Metadata = {
  title: "Photography Stories & Wedding Blogs | FotoIndia",
  description:
    "Explore wedding photography inspiration, real celebrations, photography tips and stories from FotoIndia in Bengaluru.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Stories & Inspiration | FotoIndia",
    description:
      "Real celebrations, photography inspiration and stories from FotoIndia.",
    url: `${businessInfo.websiteUrl}/blog`,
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
      name: "Blog",
      item: `${businessInfo.websiteUrl}/blog`,
    },
  ],
};

function formatDate(date: string | null) {
  if (!date) return "Recently published";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export default async function BlogPage() {
  const supabase = await createClient();
  const posts = await getPublishedBlogPosts(supabase);

  const featuredPost = posts.find((post) => post.is_featured) ?? posts[0];
  const remainingPosts = featuredPost
    ? posts.filter((post) => post.id !== featuredPost.id)
    : [];

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumbSchema} />

      {/* Journal introduction */}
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
              FotoIndia · The Journal
            </p>

            <h1 className="serif mt-6 text-5xl leading-[1.08] tracking-tight sm:text-6xl md:text-8xl">
              Stories worth
              <br />
              <span className="italic text-[#c2a783]">
                remembering.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
              A collection of beautiful celebrations, photography
              inspiration and little stories behind the moments we capture.
            </p>
          </div>

          <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-5 text-[9px] uppercase tracking-[0.2em] text-white/45 sm:text-[10px]">
            <span>The FotoIndia Journal</span>
            <span>Stories · Weddings · Inspiration</span>
          </div>
        </div>
      </section>

      {/* Featured article */}
      {featuredPost && (
        <section className="bg-[#fffdf9] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex items-center gap-3">
              <span className="h-px w-10 bg-[#a88965]" />
              <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
                Editor's selection
              </p>
            </div>

            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group grid overflow-hidden rounded-sm bg-[#eee8df] md:grid-cols-2"
            >
              <div className="relative min-h-[280px] overflow-hidden md:min-h-[520px]">
                {featuredPost.cover_image ? (
                  <Image
                    src={featuredPost.cover_image}
                    alt={featuredPost.cover_alt || featuredPost.title}
                    fill
                    unoptimized={!isOptimizablePublicImage(featuredPost.cover_image)}
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] items-center justify-center bg-[#d8cabb]">
                    <BookOpen size={42} className="text-[#806b56]" />
                  </div>
                )}

                <span className="absolute left-5 top-5 bg-[#211d19] px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white">
                  Featured story
                </span>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 md:p-14">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                  {featuredPost.category || "Photography"}
                </p>

                <h2 className="serif mt-5 text-3xl leading-tight text-[#211d19] transition-colors group-hover:text-[#806b56] sm:text-4xl md:text-5xl">
                  {featuredPost.title}
                </h2>

                <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#211d19]/10 pt-5 text-[10px] uppercase tracking-[0.15em] text-[#756b61]">
                  <span>{formatDate(featuredPost.published_at)}</span>
                  <span className="inline-flex items-center gap-2 text-[#211d19]">
                    Read story
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* All articles */}
      <section className="bg-[#f1e9e1] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
                Explore the journal
              </p>
              <h2 className="serif mt-4 text-4xl text-[#211d19] md:text-6xl">
                Latest stories.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
              Discover inspiration, thoughtful details and stories from
              behind the camera.
            </p>
          </div>

          {remainingPosts.length > 0 ? (
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {remainingPosts.map((post, index) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#ded4c8]">
                    {post.cover_image ? (
                      <Image
                        src={post.cover_image}
                        alt={post.cover_alt || post.title}
                        fill
                        unoptimized={!isOptimizablePublicImage(post.cover_image)}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <BookOpen size={36} className="text-[#806b56]" />
                      </div>
                    )}

                    <span className="absolute bottom-4 left-4 bg-[#211d19] px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-white">
                      {post.category || "Photography"}
                    </span>
                  </div>

                  <div className="pt-5">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-[#8b7968]">
                      {formatDate(post.published_at)}
                    </p>

                    <h3 className="serif mt-3 text-2xl leading-snug text-[#211d19] transition-colors group-hover:text-[#806b56]">
                      {post.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-[var(--muted)]">
                      {post.excerpt}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.17em] text-[#211d19]">
                      Read article
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : !featuredPost ? (
            <div className="border border-[#211d19]/10 px-6 py-20 text-center">
              <BookOpen
                size={34}
                className="mx-auto text-[#a88965]"
              />
              <h3 className="serif mt-5 text-3xl text-[#211d19]">
                Something beautiful is coming.
              </h3>
              <p className="mt-3 text-sm text-[var(--muted)]">
                Our journal is being prepared. Please check back soon.
              </p>
            </div>
          ) : (
            <p className="border-t border-[#211d19]/10 pt-8 text-sm text-[var(--muted)]">
              More stories are coming soon.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

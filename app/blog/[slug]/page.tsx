
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";

import JsonLd from "@/components/JsonLd";
import BlogContent from "@/components/blog/BlogContent";
import { businessInfo } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import {
  getPublishedBlogPostBySlug,
  getPublishedBlogPosts,
} from "@/lib/supabase/blog";
import { isOptimizablePublicImage } from "@/lib/public-service-image";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const getPublishedArticle = cache(async (slug: string) => {
  const client = await createClient();
  return getPublishedBlogPostBySlug(client, slug);
});

function formatDate(date: string | null) {
  if (!date) return "Recently published";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedArticle(slug);

  if (!post) {
    return {
      title: "Article Not Found | FotoIndia",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = post.seo_title || post.title;
  const description =
    post.seo_description ||
    post.excerpt ||
    "Explore photography stories and inspiration from FotoIndia.";

  const canonicalUrl = `${businessInfo.websiteUrl}/blog/${post.slug}`;

  return {
    title: `${title} | FotoIndia`,
    description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "FotoIndia",
      locale: "en_IN",
      type: "article",
      publishedTime: post.published_at ?? undefined,
      authors: [post.author || "FotoIndia"],
      images: post.cover_image
        ? [
            {
              url: post.cover_image,
              alt: post.cover_alt || post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.cover_image ? [post.cover_image] : undefined,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = await getPublishedArticle(slug);

  if (!post) notFound();

  const allPosts = await getPublishedBlogPosts(await createClient(), 10);

  const relatedPosts = allPosts
    .filter(
      (item) =>
        item.id !== post.id &&
        item.category === post.category,
    )
    .slice(0, 3);

  const articleUrl = `${businessInfo.websiteUrl}/blog/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description:
      post.seo_description || post.excerpt,
    image: post.cover_image
      ? [post.cover_image]
      : undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      name: post.author || "FotoIndia",
    },
    publisher: {
      "@type": "Organization",
      name: "FotoIndia",
      url: businessInfo.websiteUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    articleSection: post.category,
    keywords: post.tags?.join(", "),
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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Article header */}
      <section className="bg-[#211d19] px-5 pb-16 pt-28 text-[#f3efe8] sm:px-8 md:pb-20 md:pt-36">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/blog"
            aria-label="Back to journal"
            className="inline-flex min-h-11 min-w-11 items-center gap-2 text-xs uppercase tracking-[0.17em] text-white/55 transition hover:text-white"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <div className="mt-14">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#c2a783] sm:text-xs">
              FotoIndia Journal · {post.category || "Photography"}
            </p>

            <h1 className="serif mt-6 max-w-4xl text-4xl leading-[1.13] tracking-tight sm:text-5xl md:text-7xl">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-7 max-w-3xl text-sm leading-8 text-white/60 sm:text-base">
                {post.excerpt}
              </p>
            )}

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-[10px] uppercase tracking-[0.16em] text-white/50">
              <span>By {post.author || "FotoIndia"}</span>
              <span>{formatDate(post.published_at)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <section className="bg-[#fffdf9] px-5 pt-8 sm:px-8 md:pt-12">
        <div className="relative mx-auto aspect-[16/10] max-w-6xl overflow-hidden bg-[#ded4c8] sm:aspect-[16/8]">
          {post.cover_image ? (
            <Image
              src={post.cover_image}
              alt={post.cover_alt || post.title}
              fill
              priority
              unoptimized={!isOptimizablePublicImage(post.cover_image)}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-contain"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <BookOpen size={48} className="text-[#806b56]" />
            </div>
          )}
        </div>
      </section>

      {/* Article body */}
      <section className="bg-[#fffdf9] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-20">
          <div className="min-w-0">
            <BlogContent content={post.content} />

            {post.tags?.length > 0 && (
              <div className="mt-14 border-t border-[#ded3c6] pt-7">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b7968]">
                  Explore topics
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#ded3c6] px-4 py-2 text-xs text-[#766456]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-14 border-t border-[#ded3c6] pt-8">
              <Link
                href="/blog"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#211d19] px-7 text-sm text-white transition hover:bg-[#40362d]"
              >
                <ArrowLeft size={15} />
                Explore more stories
              </Link>
            </div>
          </div>

          {/* Article sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="border-t border-[#a88965] pt-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b7968]">
                The journal
              </p>

              <h2 className="serif mt-4 text-3xl leading-tight text-[#211d19]">
                Every frame has a story.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#766456]">
                Discover beautiful celebrations, meaningful details and
                moments captured by FotoIndia.
              </p>

              <Link
                href="/blog"
                className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#382b23] transition hover:text-[#a88965]"
              >
                Visit the journal
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related stories */}
      {relatedPosts.length > 0 && (
        <section className="bg-[#f1e9e1] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
              Continue exploring
            </p>

            <h2 className="serif mt-4 text-4xl text-[#211d19] md:text-5xl">
              More stories to discover.
            </h2>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#ded4c8]">
                    {item.cover_image ? (
                      <Image
                        src={item.cover_image}
                        alt={item.cover_alt || item.title}
                        fill
                        unoptimized={!isOptimizablePublicImage(item.cover_image)}
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <BookOpen size={32} className="text-[#806b56]" />
                      </div>
                    )}
                  </div>

                  <p className="mt-5 text-[10px] uppercase tracking-[0.15em] text-[#8b7968]">
                    {item.category || "Photography"}
                  </p>

                  <h3 className="serif mt-2 text-2xl leading-snug text-[#211d19] transition-colors group-hover:text-[#806b56]">
                    {item.title}
                  </h3>

                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#382b23]">
                    Read story
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

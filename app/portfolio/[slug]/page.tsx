import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getGallery } from "@/lib/supabase/gallery";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import PortfolioReveal from "@/components/PortfolioReveal";
import JsonLd from "@/components/JsonLd";
import RelatedPortfolioWorks from "@/components/RelatedPortfolioWorks";

async function findItem(id: string) {
  const items = await getGallery(await createClient());
  return items.find((item) => item.id === id) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await findItem(slug).catch(() => null);

  if (!item) {
    return {
      title: "Photography Portfolio",
      robots: { index: false, follow: true },
    };
  }

  return {
    title: `${item.title} | FotoIndia`,
    description: `${item.category} photography by FotoIndia in Bengaluru.`,
    alternates: { canonical: `/portfolio/${item.id}` },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "FotoIndia",
      title: `${item.title} | FotoIndia`,
      description: `${item.category} photography by FotoIndia in Bengaluru.`,
      images: [item.image || "/images/hero.png"],
    },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let items;

  try {
    items = await getGallery(await createClient());
  } catch {
    notFound();
  }

  const currentIndex = items.findIndex((item) => item.id === slug);
  const item = currentIndex >= 0 ? items[currentIndex] : null;

  if (!item) notFound();

  const previousItem = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextItem =
    currentIndex < items.length - 1 ? items[currentIndex + 1] : null;

  const pageUrl = `https://fotoindia.in/portfolio/${item.id}`;

  const breadcrumb = {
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
        name: item.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={breadcrumb} />

      {/* Editorial heading */}
      <section className="portfolio-detail-header">
        <div className="container">
          <Link href="/portfolio" className="portfolio-detail-back min-h-11 min-w-11 justify-center" aria-label="Back to the portfolio" title="Back to the portfolio">
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>

          <PortfolioReveal className="portfolio-detail-heading">
            <p className="portfolio-detail-eyebrow">
              {item.category} <span>·</span> Bengaluru, India
            </p>

            <h1 className="serif">{item.title}</h1>

            <p className="portfolio-detail-intro">
              A moment worth keeping. A story captured by FotoIndia.
            </p>
          </PortfolioReveal>
        </div>
      </section>

      {/* Cinematic photograph */}
      <section className="portfolio-detail-visual">
        <PortfolioReveal className="portfolio-detail-image-frame">
          {item.image ? (
            <PublicServiceImage
              src={item.image}
              alt={item.alt}
              sizes="(max-width: 768px) 100vw, 94vw"
              className="portfolio-detail-image"
              priority
            />
          ) : (
            <div className="portfolio-detail-image-fallback">
              Photograph coming soon
            </div>
          )}

          <div className="portfolio-detail-image-caption">
            <span>FOTOINDIA</span>
            <span>{item.category}</span>
          </div>
        </PortfolioReveal>
      </section>

      {/* Photograph story */}
      <section className="portfolio-detail-story">
        <div className="container">
          <PortfolioReveal className="portfolio-detail-story-inner">
            <p className="portfolio-detail-eyebrow">A FotoIndia photograph</p>

            <h2 className="serif">Some moments deserve to stay with us.</h2>

            <p>
              From the atmosphere to the smallest details, every photograph
              preserves a part of a story. This image is part of the FotoIndia
              collection of {item.category.toLowerCase()} photography.
            </p>
          </PortfolioReveal>
        </div>
      </section>

      <RelatedPortfolioWorks currentId={item.id} category={item.category} />

      {/* Previous and next navigation */}
      <section className="portfolio-detail-navigation">
        <div className="container">
          <div className="portfolio-detail-nav-inner">
            {previousItem ? (
              <Link
                href={`/portfolio/${previousItem.id}`}
                aria-label={`Previous photograph: ${previousItem.title}`}
                className="portfolio-detail-nav-link"
              >
                <ChevronLeft size={20} aria-hidden="true" />
                <strong>{previousItem.title}</strong>
              </Link>
            ) : (
              <div />
            )}

            {nextItem ? (
              <Link
                href={`/portfolio/${nextItem.id}`}
                aria-label={`Next photograph: ${nextItem.title}`}
                className="portfolio-detail-nav-link portfolio-detail-nav-next"
              >
                <ChevronRight size={20} aria-hidden="true" />
                <strong>{nextItem.title}</strong>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="portfolio-detail-cta">
        <PortfolioReveal className="portfolio-detail-cta-inner">
          <p className="portfolio-detail-eyebrow">
            Your story, beautifully captured
          </p>

          <h2 className="serif">Have a story of your own?</h2>

          <p>
            Let&apos;s create photographs that you&apos;ll want to revisit for
            years to come.
          </p>

          <Link href="/booking" className="portfolio-detail-cta-button">
            Make an enquiry <span aria-hidden="true">↗</span>
          </Link>
        </PortfolioReveal>
      </section>
    </main>
  );
}

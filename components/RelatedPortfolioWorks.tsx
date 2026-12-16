import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getGallery } from "@/lib/supabase/gallery";
import { PublicServiceImage } from "@/components/PublicServiceImage";
import PortfolioReveal from "@/components/PortfolioReveal";

type Props = {
  currentId: string;
  category: string;
};

export default async function RelatedPortfolioWorks({
  currentId,
  category,
}: Props) {
  let relatedItems;

  try {
    const items = await getGallery(await createClient());

    relatedItems = items
      .filter(
        (item) =>
          item.id !== currentId && item.category === category && item.image,
      )
      .slice(0, 3);
  } catch {
    return null;
  }

  if (!relatedItems.length) return null;

  return (
    <section className="related-portfolio">
      <div className="container">
        <PortfolioReveal className="related-portfolio-heading">
          <p className="portfolio-detail-eyebrow">Continue exploring</p>

          <h2 className="serif">More from the collection.</h2>
        </PortfolioReveal>

        <div className="related-portfolio-grid">
          {relatedItems.map((item, index) => (
            <PortfolioReveal
              key={item.id}
              className="related-portfolio-reveal"
              delay={index * 100}
            >
              <Link
                href={`/portfolio/${item.id}`}
                className="related-portfolio-card"
              >
                <div className="related-portfolio-image group relative aspect-[4/5] w-full overflow-hidden bg-[#e9e0d5]">
                  <PublicServiceImage
                    src={item.image!}
                    alt={item.alt}
                    sizes="(max-width: 768px) 85vw, 30vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <span className="related-portfolio-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <div className="related-portfolio-caption">
                  <h3 className="serif">{item.title}</h3>
                  <span>{item.category}</span>
                </div>
              </Link>
            </PortfolioReveal>
          ))}
        </div>

        <div className="related-portfolio-footer">
          <Link href="/portfolio">
            Explore the complete portfolio <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

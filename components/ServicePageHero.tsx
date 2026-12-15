
import { PublicServiceImage } from "@/components/PublicServiceImage";

type ServicePageHeroProps = {
  title: string;
  description: string;
  introduction: string;
  image: string;
  alt: string;
};

export default function ServicePageHero({
  title,
  description,
  introduction,
  image,
  alt,
}: ServicePageHeroProps) {
  return (
    <section className="service-detail-hero relative overflow-hidden bg-[#f1e9e1] px-5 pb-16 pt-32 text-[#392b24] sm:px-8 md:pb-24 md:pt-40 lg:px-12">
      <div className="relative mx-auto max-w-7xl">
        <div className="service-detail-intro grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-10 bg-[#987658]" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#8a6d54]">
                FotoIndia · Bengaluru
              </p>
            </div>

            <h1 className="serif max-w-5xl break-words text-5xl leading-[1.04] tracking-tight sm:text-6xl md:text-7xl lg:text-[88px]">
              {title}
              <span className="service-detail-title-dot">.</span>
            </h1>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-base leading-8 text-[#79695d] sm:text-lg">
              {description}
            </p>

            <p className="mt-5 border-l border-[#987658]/50 pl-5 text-sm leading-8 text-[#8a7564]">
              {introduction}
            </p>
          </div>
        </div>

        <div className="service-detail-image-wrap relative mt-14 md:mt-20">
          <div className="service-detail-image-frame relative aspect-[4/3] overflow-hidden bg-[#ded3c6] md:aspect-[16/8]">
            {image ? (
              <PublicServiceImage
                src={image}
                alt={alt}
                sizes="(max-width: 639px) calc(100vw - 2.5rem), (max-width: 1023px) calc(100vw - 4rem), (max-width: 1375px) calc(100vw - 6rem), 1280px"
                priority
                className="object-cover service-detail-image"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-[#79695d]">
                Service image coming soon
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            <div className="pointer-events-none absolute bottom-0 left-0 flex w-full items-end justify-between gap-4 p-5 text-white sm:p-8">
              <p className="text-[9px] uppercase tracking-[0.25em] sm:text-[10px]">
                Photography · Videography
              </p>

              <p className="serif text-xl italic sm:text-2xl">
                Every frame, a feeling.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-b border-[#392b24]/15 pb-5">
          <span className="text-[9px] uppercase tracking-[0.22em] text-[#8a6d54]">
            Crafted around your moments
          </span>

          <span className="text-[9px] uppercase tracking-[0.22em] text-[#8a6d54]">
            Vijayanagar · Bengaluru
          </span>
        </div>
      </div>
    </section>
  );
}

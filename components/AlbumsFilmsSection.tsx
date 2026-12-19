
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { getCoupleAlbums } from "@/lib/supabase/albums";
import { getFeaturedFilm, getFilms } from "@/lib/supabase/films";
import { isOptimizablePublicImage } from "@/lib/public-service-image";

const showcaseItems = [
  {
    eyebrow: "Wedding photography",
    title: "Albums",
    subtitle: "Browse photographs from the celebrations we have covered.",
    link: "/albums",
    linkLabel: "Visit the albums",
    meta: "Curated Galleries",
    icon: Images,
    image: "/images/hero.png",
    imagePosition: "center",
  },
  {
    eyebrow: "Wedding films",
    title: "Films",
    subtitle: "Watch wedding celebrations and the people who shared them.",
    link: "/films",
    linkLabel: "Explore the films",
    meta: "Cinematic Stories",
    icon: Film,
    image: "https://img.youtube.com/vi/l_f6tv691SU/maxresdefault.jpg",
    imagePosition: "center",
  },
];

type ShowcaseItem = (typeof showcaseItems)[number];

function ShowcaseTiltCard({
  item,
  index,
  isVisible,
}: {
  item: ShowcaseItem;
  index: number;
  isVisible: boolean;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const Icon = item.icon;

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Gentle, refined 3D tilt (max ~4.5deg)
    const rotateX = ((y - centerY) / centerY) * -4.5;
    const rotateY = ((x - centerX) / centerX) * 4.5;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setTransform(
      "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  }

  return (
    <section
      aria-labelledby="stories-heading"
      className="relative w-full overflow-hidden bg-[#f1e9e1]"
    >
      {/* Editorial heading */}
      <div className="mx-auto flex w-full flex-col justify-between gap-6 px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 lg:flex-row lg:items-end lg:px-14 lg:pb-14 lg:pt-24">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#927965] sm:text-xs">
            <span className="h-px w-9 bg-[#927965]" />
            Beyond the photographs
          </p>

          <h2
            id="stories-heading"
            className="font-serif text-4xl leading-[1.08] tracking-tight text-[#33251f] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Your stories,
            <br />
            <span className="italic text-[#927965]">
              beautifully preserved.
            </span>
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-7 text-[#79695e] lg:pb-2 lg:text-right">
          Some moments deserve more than a memory. Discover our photographs
          and films, created to be experienced again and again.
        </p>
      </div>

      {/* Full-width photographic showcase */}
      <div className="grid w-full grid-cols-1 md:grid-cols-2">
        {showcaseItems.map((item, index) => (
          <Link
            key={item.title}
            href={item.link}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            aria-label={`${item.linkLabel}: ${item.title}`}
            className="group relative block min-h-[420px] overflow-hidden bg-[#33251f] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white sm:min-h-[520px] lg:min-h-[650px]"
          >
            {/* CMS thumbnail */}
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              unoptimized={!isOptimizablePublicImage(item.image)}
              priority={index === 0}
              className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
            />

            {/* Cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10 transition-all duration-700 group-hover:from-black/80 group-hover:via-black/30" />

            {/* Hover content */}
            <div
              className="
                absolute inset-x-6 bottom-8 z-10
                translate-y-5 opacity-0
                transition-all duration-500 ease-out
                group-hover:translate-y-0 group-hover:opacity-100
                group-focus-visible:translate-y-0 group-focus-visible:opacity-100
                max-sm:translate-y-0 max-sm:opacity-100
                sm:inset-x-10 sm:bottom-12
                lg:inset-x-12 lg:bottom-14
              "
            >
              <h3 className="font-serif text-4xl leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
                {item.title}
              </h3>

              <p className="mt-4 max-w-md text-xs leading-6 text-white/80 sm:text-sm">
                {item.description}
              </p>

              <span className="mt-6 inline-flex items-center gap-3 border-b border-white/70 pb-2 text-[10px] uppercase tracking-[0.22em] text-white">
                {item.linkLabel}
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </div>

            {/* Subtle divider */}
            {index === 0 && (
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 hidden h-full w-px bg-white/20 md:block"
              />
            )}
          </Link>
        ))}
      </div>
    </section>
  );
}

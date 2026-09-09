import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import ServicesGrid from "@/components/ServicesGrid";
import GalleryGrid from "@/components/GalleryGrid";

export default function HomePage() {
  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden bg-black text-white">
        <Image
          src="/images/hero.jpg"
          alt="MG Entertainment"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-end px-6 pb-20 pt-32">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/70">
              Photography • Videography • Events
            </p>

            <h1 className="serif text-5xl leading-[0.95] sm:text-6xl md:text-8xl">
              We capture
              <br />
              moments that
              <br />
              <span className="italic">last forever.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/70 md:text-lg">
              MG Entertainment creates memorable visual stories and
              unforgettable event experiences across Bengaluru.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Plan Your Event
              </Link>

              <Link
                href="#portfolio"
                className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          <Stat value="10+" label="Years Experience" />
          <Stat value="1000+" label="Events Covered" />
          <Stat value="500+" label="Happy Clients" />
          <Stat value="24/7" label="Event Support" />
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-black/45">
              Selected Work
            </p>

            <h2 className="mt-3 text-4xl font-serif sm:text-5xl">
              Our Gallery
            </h2>

            <p className="mt-4 max-w-2xl text-black/55">
              A collection of moments captured by MG Entertainment.
            </p>
          </div>

          <GalleryGrid featuredOnly />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-black/45">
              What We Do
            </p>

            <h2 className="mt-3 text-4xl font-serif sm:text-5xl">
              Our Services
            </h2>
          </div>

          <ServicesGrid />
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="bg-[#1d1a17] py-24 text-white">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-white/60">
                Selected Work
              </p>

              <h2 className="serif mt-3 text-4xl md:text-5xl">
                Stories we&apos;ve captured.
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="text-sm text-white/70 hover:text-white"
            >
              View all work →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {portfolioProjects.slice(0, 4).map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group overflow-hidden rounded-2xl bg-white/10"
              >
                {/* Image Placeholder */}
                <div className="flex aspect-[3/4] items-center justify-center bg-white/10 p-6 text-center transition duration-500 group-hover:bg-white/15">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-white/40">
                      Image Placeholder
                    </p>

                    <p className="mt-3 text-sm text-white/70">
                      {project.coverAlt}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    {project.category}
                  </p>

                  <h3 className="serif mt-2 text-2xl">{project.title}</h3>

                  <span className="mt-3 inline-block text-sm text-white/60">
                    View story →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="bg-[#171512] px-6 py-24 text-white md:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/40">
              About MG Entertainment
            </p>

            <h2 className="serif mt-4 text-4xl md:text-6xl">
              More than photography.
              <br />
              We tell your story.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-white/65">
              Every event has its own energy, emotions and unforgettable
              moments. Our job is to preserve those moments through thoughtful
              photography, cinematic videography and professional event
              experiences.
            </p>

            <p className="mt-6 leading-8 text-white/65">
              Based in Bengaluru, MG Entertainment works with clients to turn
              important celebrations into memories they can revisit for years to
              come.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#f5f2ed] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-black/50">
            Let&apos;s create something memorable
          </p>

          <h2 className="serif mt-4 text-5xl md:text-7xl">
            Planning something special?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-black/60">
            Tell us about your event and our team will get back to you with the
            right photography, videography or entertainment solution.
          </p>

          <div className="mt-9 flex justify-center gap-4">
            <a
              href="tel:+919845207421"
              className="rounded-full bg-black px-7 py-3.5 text-sm text-white"
            >
              Call Us
            </a>

            <a
              href="https://wa.me/919845207421"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-black/20 px-7 py-3.5 text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-r border-black/10 px-6 py-10 text-center last:border-r-0">
      <div className="serif text-3xl md:text-4xl">{value}</div>
      <div className="mt-2 text-xs uppercase tracking-wider text-black/45">
        {label}
      </div>
    </div>
  );
}

function PortfolioImage({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    <div
      className={`relative min-h-[280px] overflow-hidden rounded-2xl bg-[#ddd5ca] ${className}`}
    >
      <Image
        src={src}
        alt="MG Entertainment portfolio"
        fill
        className="object-cover transition duration-700 hover:scale-105"
      />
    </div>
  );
}

import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";

export const metadata = {
  title: "Portfolio | MG Entertainment Bengaluru",
  description:
    "Explore wedding, pre-wedding, maternity and event photography by MG Entertainment in Bengaluru.",
};

export default function PortfolioPage() {
  return (
    <main>

      {/* Hero */}
      <section className="bg-[#1d1a17] py-28 text-white">
        <div className="container">

          <p className="text-sm uppercase tracking-[0.28em] text-white/60">
            Selected Work
          </p>

          <h1 className="serif mt-5 max-w-4xl text-5xl leading-tight md:text-7xl">
            Stories we&apos;ve captured.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Explore some of the celebrations, people and moments
            captured by MG Entertainment across Bengaluru.
          </p>

        </div>
      </section>


      {/* Portfolio */}
      <section className="container py-24">

        <div className="grid gap-8 md:grid-cols-2">

          {portfolioProjects.map((project, index) => (

            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className={`group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] ${
                index === 0 ? "md:row-span-2" : ""
              }`}
            >

              {/* Image Placeholder */}
              <div
                className={`relative flex items-center justify-center overflow-hidden bg-[#ded6cb] ${
                  index === 0
                    ? "aspect-[4/5]"
                    : "aspect-[4/3]"
                }`}
              >

                <div className="px-8 text-center">

                  <p className="text-sm text-[var(--muted)]">
                    Image Placeholder
                  </p>

                  <p className="mt-2 text-xs text-[var(--muted)]">
                    {project.coverAlt}
                  </p>

                </div>

              </div>


              {/* Content */}
              <div className="p-7">

                <div className="flex items-center justify-between gap-4">

                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                    {project.category}
                  </p>

                  <span className="text-xs text-[var(--muted)]">
                    {project.year}
                  </span>

                </div>

                <h2 className="serif mt-3 text-3xl">
                  {project.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {project.description}
                </p>

                <span className="mt-5 inline-block text-sm font-medium">
                  View story →
                </span>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* CTA */}
      <section className="bg-[#e9e0d5] py-24">

        <div className="container text-center">

          <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">
            Your story could be next
          </p>

          <h2 className="serif mx-auto mt-4 max-w-3xl text-4xl md:text-6xl">
            Let&apos;s create something memorable.
          </h2>

          <Link
            href="/#contact"
            className="mt-8 inline-block rounded-full bg-[var(--foreground)] px-7 py-3 text-sm text-white"
          >
            Get a Quote
          </Link>

        </div>

      </section>

    </main>
  );
}
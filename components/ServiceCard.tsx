import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import { getServicePath } from "@/lib/service-slug";
import { ArrowRight } from "lucide-react";

export function ServiceCard({ service }: { service: Service }) {
  const href = getServicePath(service.slug);
  if (!href) return null;

  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition duration-500 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#ded6cb]">
        <Image
          src={service.heroImage}
          alt={service.imageAlt}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        <div className="absolute inset-0 bg-black/10 transition group-hover:bg-black/20" />
      </div>

      <div className="p-6">
        <h3 className="serif break-words text-2xl">{service.shortTitle}</h3>

        <p className="mt-3 break-words text-sm leading-6 text-[var(--muted)]">
          {service.description}
        </p>

        <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
          Explore service
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
        </div>
      </div>
    </Link>
  );
}

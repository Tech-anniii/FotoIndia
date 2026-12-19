"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type ServiceTiltCardProps = {
  href: string;
  title: string;
  description: string;
  index: number;
  imageSlot: ReactNode;
};

export function ServiceTiltCard({
  href,
  title,
  description,
  index,
  imageSlot,
}: ServiceTiltCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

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

  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <div
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
      style={{ transitionDelay: `${(index % 3) * 120}ms` }}
    >
      <Link
        ref={cardRef}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform,
          transformStyle: "preserve-3d",
          transition:
            glare.opacity === 1
              ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease"
              : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease",
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#392b24]/10 bg-[#fffdf9]/90 p-3 shadow-[0_18px_45px_rgba(57,43,36,0.07)] outline-none hover:border-[#9b795c]/45 hover:shadow-[0_28px_65px_rgba(57,43,36,0.16)] focus-visible:ring-2 focus-visible:ring-[#9b795c] focus-visible:ring-offset-4"
      >
        {/* Warm Interactive 3D Cursor Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-500"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(460px circle at ${glare.x}% ${glare.y}%, rgba(245, 238, 229, 0.42), rgba(155, 121, 92, 0.08) 42%, transparent 75%)`,
          }}
        />

        {/* Framed Portrait Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#e7e0d6]">
          {imageSlot}

          {/* Subtle Editorial Gradient Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241914]/55 via-transparent to-black/10 opacity-75 transition-opacity duration-500 group-hover:opacity-90" />

          {/* Architectural Inner Hairline Frame */}
          <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-white/25 transition-all duration-500 group-hover:inset-3.5 group-hover:border-white/50" />

          {/* Top Index Badge */}
          <span className="absolute left-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/45 bg-[#392b24]/35 font-serif text-xs tracking-wider text-[#fffdf9] backdrop-blur-md transition-transform duration-500 group-hover:scale-105">
            {formattedIndex}
          </span>

          {/* Bottom Location Eyebrow Overlay */}
          <div className="absolute inset-x-4 bottom-4 z-10 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.26em] text-[#f5eee5]/90">
              FotoIndia · Bengaluru
            </p>
            <span className="h-px w-6 bg-[#f5eee5]/60 transition-all duration-500 group-hover:w-12 group-hover:bg-white" />
          </div>
        </div>

        {/* Card Text Content */}
        <div className="relative z-10 flex flex-1 flex-col justify-between px-2 pb-2 pt-5">
          <div>
            <h3 className="serif font-serif break-words text-2xl leading-snug text-[#392b24] transition-colors duration-300 group-hover:text-[var(--accent,#8a6d54)]">
              {title}
            </h3>

            <p className="mt-2.5 line-clamp-3 break-words text-sm leading-7 text-[var(--muted,#79695d)]">
              {description}
            </p>
          </div>

          {/* Interactive Action Row */}
          <div className="mt-6 flex items-center justify-between border-t border-[#392b24]/10 pt-4">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#795c45] transition-colors duration-300 group-hover:text-[#392b24]">
              Explore service
            </span>

            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#392b24]/20 bg-[#f5eee5]/80 text-[#392b24] transition-all duration-500 group-hover:border-[#392b24] group-hover:bg-[#392b24] group-hover:text-[#fffdf9]"
            >
              <ArrowUpRight
                size={15}
                strokeWidth={1.6}
                className="transition-transform duration-500 group-hover:rotate-45"
              />
            </span>
          </div>
        </div>

        {/* Bottom Accent Progress Line */}
        <div className="mx-2 mt-2 h-px overflow-hidden bg-[#392b24]/10">
          <div className="h-full w-0 bg-[#9b795c] transition-all duration-700 ease-out group-hover:w-full" />
        </div>
      </Link>
    </div>
  );
}
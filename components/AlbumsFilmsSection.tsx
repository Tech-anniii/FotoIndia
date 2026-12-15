"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Film, Images } from "lucide-react";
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
    <div
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 160 + 150}ms` }}
    >
      <Link
        ref={cardRef}
        href={item.link}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={`${item.linkLabel}: ${item.title}`}
        style={{
          transform,
          transformStyle: "preserve-3d",
          transition:
            glare.opacity === 1
              ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease"
              : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease",
        }}
        className="group relative block overflow-hidden rounded-2xl border border-[#33251f]/10 bg-[#fffdf9] p-3.5 shadow-[0_20px_55px_rgba(51,37,31,0.09)] outline-none hover:border-[#927965]/40 hover:shadow-[0_32px_75px_rgba(51,37,31,0.18)] focus-visible:ring-2 focus-visible:ring-[#927965] focus-visible:ring-offset-4 sm:p-4"
      >
        {/* Warm Interactive 3D Light Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-500"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(520px circle at ${glare.x}% ${glare.y}%, rgba(245, 238, 232, 0.38), rgba(146, 121, 101, 0.08) 40%, transparent 75%)`,
          }}
        />

        {/* Framed Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e9ded4]">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized={!isOptimizablePublicImage(item.image)}
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            style={{ objectPosition: item.imagePosition }}
          />

          {/* Multi-layered editorial vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#241914]/80 via-[#241914]/15 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

          {/* Architectural Inner Hairline Frame */}
          <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/25 transition-all duration-500 group-hover:inset-4 group-hover:border-white/45" />

          {/* Top Bar: Index Pill & Category Tag */}
          <div className="absolute inset-x-5 top-5 z-10 flex items-center justify-between sm:inset-x-6 sm:top-6">
            

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#33251f]/35 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#f5eee8] backdrop-blur-md transition-all duration-500 group-hover:border-white/55 group-hover:bg-[#33251f]/55">
              <Icon size={12} strokeWidth={1.6} />
              {item.meta}
            </span>
          </div>

          {/* Bottom Bar: Eyebrow & Subtle CTA */}
          <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between sm:inset-x-6 sm:bottom-6">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.28em] text-[#f5eee8]/90">
                {item.eyebrow}
              </span>
              <span className="mt-1.5 block h-px w-8 bg-[#f5eee8]/60 transition-all duration-500 group-hover:w-16 group-hover:bg-[#fffdf9]" />
            </div>

            <span className="translate-y-2 text-[10px] uppercase tracking-[0.22em] text-white/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-white/95">
              {item.linkLabel}
            </span>
          </div>
        </div>

        {/* Card Footer Details */}
        <div className="relative z-10 flex items-start justify-between gap-5 px-2 pb-2 pt-6 sm:px-3">
          <div>
            <h3 className="font-serif text-3xl tracking-tight text-[#33251f] transition-colors duration-300 group-hover:text-[#927965] sm:text-4xl">
              {item.title}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-[#79695e]">
              {item.subtitle}
            </p>
          </div>

          {/* Interactive Magnetic Arrow Circle */}
          <span
            aria-hidden="true"
            className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#33251f]/20 bg-[#f5eee8]/70 text-[#33251f] transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-[#33251f] group-hover:bg-[#33251f] group-hover:text-[#fffdf9]"
          >
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="transition-transform duration-500 group-hover:rotate-45"
            />
          </span>
        </div>

        {/* Bottom Accent Progress Line */}
        <div className="mx-2 mt-4 h-px overflow-hidden bg-[#33251f]/12 sm:mx-3">
          <div className="h-full w-0 bg-[#927965] transition-all duration-700 ease-out group-hover:w-full" />
        </div>
      </Link>
    </div>
  );
}

export default function AlbumsFilmsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stories-heading"
      className="relative overflow-hidden bg-[#f5eee8] px-5 py-20 sm:px-8 md:py-28 lg:px-12"
    >
      {/* Subtle Ambient Warm Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-[#927965]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-0 h-[450px] w-[450px] rounded-full bg-[#927965]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1500px]">
        {/* Section Header with Staggered Entrance */}
        <div
          className={`mb-12 flex flex-col justify-between gap-6 border-b border-[#33251f]/15 pb-8 transition-all duration-1000 ease-out md:mb-16 md:flex-row md:items-end ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#927965]" />
              <p className="text-xs uppercase tracking-[0.3em] text-[#927965]">
                Stories to remember
              </p>
            </div>

            <h2
              id="stories-heading"
              className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#33251f] sm:text-5xl md:text-6xl"
            >
              Moments worth <span className="italic text-[#927965]">reliving</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#79695e] md:text-right">
            Browse our wedding albums and films, and revisit the celebrations
            we have had the privilege of documenting.
          </p>
        </div>

        {/* 3D Interactive Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
          {showcaseItems.map((item, index) => (
            <ShowcaseTiltCard
              key={item.title}
              item={item}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
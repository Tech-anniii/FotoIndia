"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Film } from "lucide-react";

const videos = [
  {
    id: "l_f6tv691SU",
    title: "FotoIndia wedding film",
    caption: "The moments",
    tag: "Reel 01",
  },
  {
    id: "2sQaI5Jmvow",
    title: "FotoIndia wedding moments",
    caption: "The memories",
    tag: "Reel 02",
  },
];

function VideoFrame({
  id,
  title,
  caption,
  tag,
  side,
  depth = "inner",
  parallaxY = 0,
}: {
  id: string;
  title: string;
  caption: string;
  tag: string;
  side: "left" | "right";
  depth?: "inner" | "outer";
  parallaxY?: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, active: false });
  const [glare, setGlare] = useState({ x: 50, y: 50 });

  const embedUrl = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&rel=0&modestbranding=1`;

  const baseRotateZ = side === "left" ? -3 : 3;
  const baseRotateY = side === "left" ? 10 : -10;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = frameRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTilt({ rotateX, rotateY, active: true });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  }

  function handleMouseLeave() {
    setTilt({ rotateX: 0, rotateY: 0, active: false });
  }

  return (
    <div
      style={{
        transform: `translate3d(0, ${parallaxY.toFixed(1)}px, 0)`,
      }}
      className="mx-auto w-full transition-transform duration-200 ease-out"
    >
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`group relative mx-auto w-full [perspective:1200px] ${
          depth === "outer" ? "max-w-[155px]" : "max-w-[195px]"
        }`}
      >
        {/* Warm Ambient Backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-xl bg-[#b99c82]/25 blur-2xl transition-all duration-700 group-hover:bg-[#98775d]/35"
        />

        {/* Archival Polaroid / Print Frame */}
        <div
          style={{
            transform: tilt.active
              ? `rotateZ(0deg) rotateX(${tilt.rotateX.toFixed(
                  2
                )}deg) rotateY(${tilt.rotateY.toFixed(
                  2
                )}deg) translateY(-8px) scale3d(1.04, 1.04, 1.04)`
              : `rotateZ(${baseRotateZ}deg) rotateY(${baseRotateY}deg) rotateX(2deg)`,
            transformStyle: "preserve-3d",
            transition: tilt.active
              ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease"
              : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease",
          }}
          className="relative rounded-sm border border-[#34251e]/10 bg-[#fffdf9] p-2 pb-3 shadow-[0_22px_48px_rgba(52,37,30,0.16),0_6px_14px_rgba(52,37,30,0.08)] group-hover:shadow-[0_32px_65px_rgba(52,37,30,0.24)]"
        >
          {/* Interactive Cursor Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, rgba(255, 253, 249, 0.48), transparent 70%)`,
            }}
          />

          {/* Full-Bleed Vertical Video Viewport (Scales 16:9 embed to fill 3:4 cleanly without black bars) */}
          <div className="relative aspect-[3/4] overflow-hidden bg-[#d8c9bb]">
            <iframe
              src={embedUrl}
              title={title}
              className="pointer-events-none absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 scale-[2.45] object-cover"
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
              tabIndex={-1}
            />

            {/* Subtle Film Grain / Vignette Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241914]/45 via-transparent to-[#241914]/15" />

            {/* Corner Reel Tag */}
            <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full border border-white/30 bg-[#34251e]/45 px-2 py-0.5 text-[7px] uppercase tracking-[0.2em] text-[#fffdf9] backdrop-blur-sm">
              <Film size={8} strokeWidth={1.75} />
              {tag}
            </span>
          </div>

          {/* Print Frame Bottom Margin Caption */}
          <div className="mt-2 flex items-center justify-between px-1">
            <span className="font-serif text-[10px] italic text-[#49372c]">
              {caption}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#b89a7f]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleScroll() {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress =
        (windowHeight / 2 - (rect.top + rect.height / 2)) / windowHeight;
      setScrollProgress(Math.max(-1, Math.min(1, progress)));
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative isolate overflow-hidden bg-[#f5eee8] px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
    >
      {/* Layered Warm Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8d8c8]/55 blur-[110px]" />
        <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-[#fffdf9]/60 to-transparent" />
        <div className="absolute bottom-0 right-0 h-2/3 w-1/3 bg-gradient-to-l from-[#e6d6c8]/45 to-transparent" />
      </div>

      {/* Subtle Editorial Frame Borders */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#b89a7f]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-[#b89a7f]/35 to-transparent"
      />

      <div className="mx-auto grid max-w-[1520px] items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.55fr)_minmax(0,0.85fr)] lg:gap-8 xl:grid-cols-[minmax(0,0.65fr)_minmax(0,0.82fr)_minmax(0,1.85fr)_minmax(0,0.82fr)_minmax(0,0.65fr)] xl:gap-5">
        {/* Left Floating 3D Video Frames - Desktop */}
        <div
          className={`hidden transition-all duration-1000 ease-out lg:flex lg:flex-col lg:items-center lg:gap-10 xl:contents ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "180ms" }}
        >
          <div className="w-full max-w-[175px] xl:col-start-1 xl:row-start-1 xl:max-w-[148px] xl:-translate-y-12">
            <VideoFrame
              id={videos[1].id}
              title="FotoIndia wedding film - left outer"
              caption={videos[1].caption}
              tag={videos[1].tag}
              side="left"
              depth="outer"
              parallaxY={scrollProgress * -24}
            />
          </div>

          <div className="hidden w-full max-w-[195px] xl:col-start-2 xl:row-start-1 xl:block xl:max-w-[180px] xl:translate-y-12">
            <VideoFrame
              id={videos[0].id}
              title="FotoIndia wedding film - left inner"
              caption={videos[0].caption}
              tag={videos[0].tag}
              side="left"
              depth="inner"
              parallaxY={scrollProgress * 22}
            />
          </div>
        </div>

        {/* Center Editorial Manifesto */}
        <div
          className={`relative z-10 mx-auto max-w-[620px] text-center transition-all duration-1000 ease-out xl:col-start-3 xl:row-start-1 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* Eyebrow */}
          <div className="mb-6 flex items-center justify-center gap-3.5">
            <span className="h-px w-9 bg-[#b89a7f]" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#907966]">
              The art of storytelling
            </p>
            <span className="h-px w-9 bg-[#b89a7f]" />
          </div>

          {/* Proportioned Brand Logo Crest */}
          <div className="mx-auto mb-7 inline-flex items-center justify-center rounded-full border border-[#c6ae99]/70 bg-[#fffdf9]/75 px-6 py-2.5 shadow-[0_8px_24px_rgba(77,53,38,0.07)] backdrop-blur-sm">
            <Image
              src="/images/foto-india-logo.png"
              alt="FotoIndia"
              width={648}
              height={137}
              priority
              className="mx-auto h-7 w-auto object-contain sm:h-8"
            />
          </div>

          {/* Manifesto Headline */}
          <h2
            id="experience-heading"
            className="font-serif text-[34px] leading-[1.12] tracking-[-0.03em] text-[#34251e] sm:text-[44px] lg:text-[52px]"
          >
            Capturing real emotions
            <br className="hidden sm:block" />
            and intimate moments,
            <br />
            preserving your special
            <br className="hidden sm:block" />
            day for{" "}
            <span className="relative inline-block italic text-[#98775d]">
              eternity.
              <svg
                aria-hidden="true"
                viewBox="0 0 180 12"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-[#b99a7d]"
              >
                <path
                  d="M2 9C48 3 132 3 178 9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Ornamental Divider */}
          <div className="mx-auto my-8 flex items-center justify-center gap-2">
            <span className="h-px w-10 bg-[#b89a7f]/70" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#98775d]" />
            <span className="h-px w-10 bg-[#b89a7f]/70" />
          </div>

          {/* Narrative Copy */}
          <div className="mx-auto max-w-[430px] space-y-4">
            <p className="text-[13px] leading-[1.95] text-[#79695e] sm:text-[14px]">
              Every wedding has a story worth remembering. From the quiet
              emotions to the unforgettable celebrations, we preserve the
              moments that make your journey yours.
            </p>

            <p className="text-[13px] leading-[1.95] text-[#79695e] sm:text-[14px]">
              Through thoughtful photography and cinematic films, your memories
              become stories you can return to for a lifetime.
            </p>
          </div>

          {/* Interactive CTA */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/#services"
              className="group relative inline-flex min-h-11 items-center gap-3 overflow-hidden rounded-full border border-[#9c7d64]/45 bg-[#34251e] px-7 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5eee8] shadow-[0_12px_28px_rgba(52,37,30,0.16)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#49372c] hover:shadow-[0_18px_36px_rgba(52,37,30,0.22)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10">Discover our experience</span>
              <ArrowRight
                aria-hidden="true"
                className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </div>

        {/* Right Floating 3D Video Frames - Desktop */}
        <div
          className={`hidden transition-all duration-1000 ease-out lg:flex lg:flex-col lg:items-center lg:gap-10 xl:contents ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "280ms" }}
        >
          <div className="w-full max-w-[195px] xl:col-start-4 xl:row-start-1 xl:max-w-[180px] xl:translate-y-12">
            <VideoFrame
              id={videos[1].id}
              title="FotoIndia wedding film - right inner"
              caption={videos[1].caption}
              tag={videos[1].tag}
              side="right"
              depth="inner"
              parallaxY={scrollProgress * 22}
            />
          </div>

          <div className="hidden w-full max-w-[175px] xl:col-start-5 xl:row-start-1 xl:block xl:max-w-[148px] xl:-translate-y-12">
            <VideoFrame
              id={videos[0].id}
              title="FotoIndia wedding film - right outer"
              caption={videos[0].caption}
              tag={videos[0].tag}
              side="right"
              depth="outer"
              parallaxY={scrollProgress * -24}
            />
          </div>
        </div>

        {/* Mobile & Tablet Dual Video Showcase */}
        <div
          className={`order-first mx-auto grid w-full max-w-md grid-cols-2 items-center gap-5 px-2 transition-all duration-1000 ease-out lg:hidden ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <VideoFrame
            id={videos[0].id}
            title={videos[0].title}
            caption={videos[0].caption}
            tag={videos[0].tag}
            side="left"
          />
          <VideoFrame
            id={videos[1].id}
            title={videos[1].title}
            caption={videos[1].caption}
            tag={videos[1].tag}
            side="right"
          />
        </div>
      </div>
    </section>
  );
}
"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const questions = [
  {
    question: "What makes a wedding photograph truly special?",
    answer:
      "It is the emotion behind the frame. The little glances, happy tears, spontaneous laughter and moments that make your story uniquely yours.",
  },
  {
    question: "What do we believe in?",
    answer:
      "We believe every couple has a different story. Our approach is to understand yours and capture it with honesty, creativity and care.",
  },
  {
    question: "How do we approach every celebration?",
    answer:
      "With an eye for the little details and a passion for meaningful storytelling. We want you to enjoy your celebration while we preserve the memories.",
  },
  {
    question: "What do we want you to remember?",
    answer:
      "Not just how everything looked, but how everything felt. Our photographs and films are made to bring those feelings back, years later.",
  },
  {
    question: "What is the FotoIndia experience?",
    answer:
      "A creative journey built around your story, your people and your special moments. We turn fleeting memories into something you can revisit forever.",
  },
];

export default function GetToKnowUs() {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!("IntersectionObserver" in window)) {
      setVideoReady(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVideoReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (videoReady) void videoRef.current?.play().catch(() => undefined);
  }, [videoReady]);

  const current = questions[activeQuestion];

  function showNextQuestion() {
    setActiveQuestion((previous) => (previous + 1) % questions.length);
  }

  return (
    <section className="relative isolate overflow-hidden bg-[#1d1a17] px-5 py-24 text-[#f5eee8] sm:px-8 sm:py-32">
      {/* Local background video */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      >
        {videoReady && <source src="/videos/about-background.mp4" type="video/mp4" />}
      </video>

      {/* Dark cinematic overlay */}
      <div className="absolute inset-0 -z-10 bg-[#1d1a17]/70" />

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#e9e0d5]">
            A Little More About Us
          </p>

          <h2 className="font-serif text-4xl text-[#fffaf4] sm:text-5xl lg:text-6xl">
            Get to Know Us
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#f5eee8]/80">
            A few thoughts about the stories we capture, the moments we cherish
            and the way we see weddings.
          </p>
        </div>

        <div
          className="mx-auto max-w-3xl border border-white/20 bg-[#e9e0d5]/95 px-7 py-10 text-[#1d1a17] shadow-[0_24px_70px_rgba(0,0,0,0.16)] sm:px-14 sm:py-14"
          aria-live="polite"
        >
          <h3 className="font-serif text-2xl leading-snug text-[#1d1a17] sm:text-4xl">
            {current.question}
          </h3>

          <p className="mt-8 whitespace-pre-line font-serif text-lg italic leading-9 text-[var(--muted)] sm:text-xl sm:leading-10">
            “{current.answer}”
          </p>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-[#1d1a17]/15 pt-7 sm:flex-row sm:items-center">
            <div className="flex gap-2">
              {questions.map((item, index) => (
                <span
                  key={item.question}
                  className={`h-1.5 w-7 transition-all duration-300 ${
                    index === activeQuestion
                      ? "bg-[var(--accent)]"
                      : "bg-[#1d1a17]/15"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={showNextQuestion}
              aria-label="Show next question"
              className="inline-flex min-h-11 min-w-11 items-center justify-center bg-[#1d1a17] px-5 py-3 text-[#f5eee8] transition-colors hover:bg-[var(--accent)]"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

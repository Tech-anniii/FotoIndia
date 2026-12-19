
"use client";

import { useEffect, useRef } from "react";

const VIDEO_SOURCE = "/videos/about-background.mp4";
const VIDEO_QUERY = "(prefers-reduced-motion: no-preference)";

export default function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const mediaQuery = window.matchMedia(VIDEO_QUERY);

    let observer: IntersectionObserver | undefined;
    let isVisible = false;

    const loadAndPlay = async () => {
      if (!video || !isVisible || !mediaQuery.matches) return;

      if (!video.src) {
        video.src = VIDEO_SOURCE;
        video.load();
      }

      try {
        await video.play();
      } catch {
        // Autoplay may be restricted by the browser.
      }
    };

    const stopPlayback = () => {
      video.pause();
    };

    const updateMotionPreference = () => {
      if (mediaQuery.matches) {
        if (isVisible) void loadAndPlay();
      } else {
        stopPlayback();
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;

          if (isVisible) {
            void loadAndPlay();
          } else {
            stopPlayback();
          }
        },
        { threshold: 0.01 }
      );

      observer.observe(video);
    } else {
      isVisible = true;
      void loadAndPlay();
    }

    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => {
      observer?.disconnect();
      mediaQuery.removeEventListener("change", updateMotionPreference);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      poster="/images/hero-video-poster.webp"
      aria-hidden="true"
      tabIndex={-1}
      className="
        pointer-events-none
        absolute inset-0
        block h-full w-full
        object-cover object-center
        scale-100
        opacity-90
      "
    />
  );
}

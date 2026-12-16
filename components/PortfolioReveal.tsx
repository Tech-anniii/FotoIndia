
"use client";

import { useEffect, useRef } from "react";

type PortfolioRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export default function PortfolioReveal({
  children,
  className = "",
  delay = 0,
}: PortfolioRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }

    element.style.setProperty("--reveal-delay", `${delay}ms`);
    element.classList.add("is-pending");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={elementRef}
      className={`portfolio-scroll-reveal ${className}`}
    >
      {children}
    </div>
  );
}

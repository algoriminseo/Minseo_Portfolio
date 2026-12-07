"use client";

import { useEffect, useRef } from "react";

export default function ScrollEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    let frame: number | null = null;

    const scheduleProgress = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const range = document.documentElement.scrollHeight - window.innerHeight;
        const fraction = range > 0 ? window.scrollY / range : 0;
        progress.style.transform = `scaleX(${Math.min(1, Math.max(0, fraction))})`;
      });
    };

    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    scheduleProgress();

    const observer = "IntersectionObserver" in window
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? new IntersectionObserver((entries, activeObserver) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-entering");
              activeObserver.unobserve(entry.target);
            }
          }
        }, { threshold: 0.15 })
      : null;

    if (observer) {
      document.querySelectorAll("[data-reveal]").forEach((section) => observer.observe(section));
    }

    return () => {
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      if (frame !== null) cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, []);

  return <div ref={progressRef} className="reading-progress" aria-hidden="true" />;
}


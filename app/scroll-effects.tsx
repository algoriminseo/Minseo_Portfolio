"use client";

import { useLayoutEffect, useRef } from "react";

export default function ScrollEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    const projects = [...document.querySelectorAll<HTMLElement>(".project")];
    projects.forEach((project) => { project.dataset.revealState = "pending"; });

    let frame: number | null = null;

    const scheduleUpdate = () => {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;

        const scrollTop = window.scrollY;
        const viewportHeight = window.innerHeight;
        const range = document.documentElement.scrollHeight - viewportHeight;
        const fraction = range > 0 ? scrollTop / range : 0;

        // Measure every row before changing its state because opening a row changes later positions.
        const nextStates = projects.map((project) => {
          const { top, bottom } = project.getBoundingClientRect();
          const current = project.dataset.revealState;

          // Rearm below the viewport with enough clearance to avoid toggling near its edge.
          if (scrollTop <= 0 || top > viewportHeight + 48) return "pending";
          // Keep the expanded height above the viewport so rearming cannot shift the page.
          if (current === "open" && bottom < -32) return "parked";
          if (top < viewportHeight - 64 && bottom > 76) return "open";
          return current;
        });

        projects.forEach((project, index) => {
          const next = nextStates[index];
          if (next && project.dataset.revealState !== next) project.dataset.revealState = next;
        });

        progress.style.transform = `scaleX(${Math.min(1, Math.max(0, fraction))})`;
      });
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(scheduleUpdate) : null;
    resizeObserver?.observe(document.body);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver?.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
      projects.forEach((project) => project.removeAttribute("data-reveal-state"));
    };
  }, []);

  return <div ref={progressRef} className="reading-progress" aria-hidden="true" />;
}


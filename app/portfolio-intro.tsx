"use client";

import { useEffect, useRef, useState } from "react";
import samuraiSprite from "../assets/intro-samurai.webp";
import { drawIntroFrame, introEnd, introMoonlightClash, introTitleReady } from "./intro-scene";

export default function PortfolioIntro() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLProgressElement>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | undefined>(undefined);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const context = canvasRef.current?.getContext("2d");
    if (!dialog?.showModal || !context || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let animationFrame: number | undefined;
    const sprite = new Image();
    sprite.src = samuraiSprite.src;

    const startIntro = (art?: HTMLImageElement) => {
      if (disposed) return;
      animationFrame = requestAnimationFrame(() => {
        // Play the intro once per browser-tab session.
        try {
          if (sessionStorage.getItem("portfolio-intro-seen")) return;
          sessionStorage.setItem("portfolio-intro-seen", "true");
        } catch {
          // The intro still works when browser storage is unavailable.
        }

        dialog.showModal();
        const start = performance.now();

        const animate = (now: number) => {
          if (!dialog.open) return;
          const elapsed = Math.min(now - start, introEnd);
          drawIntroFrame(context, elapsed, art);
          dialog.toggleAttribute("data-moonlit", elapsed >= introMoonlightClash && elapsed < introTitleReady);
          dialog.toggleAttribute("data-title-ready", elapsed >= introTitleReady);
          // Use the same clock for the artwork and the progress bar.
          if (progressRef.current) progressRef.current.value = elapsed;

          if (elapsed < introEnd) {
            animationFrame = requestAnimationFrame(animate);
          } else {
            setReady(true);
          }
        };

        drawIntroFrame(context, 0, art);
        animationFrame = requestAnimationFrame(animate);
      });
    };

    void sprite.decode().then(() => startIntro(sprite), () => startIntro());

    return () => {
      disposed = true;
      if (animationFrame !== undefined) cancelAnimationFrame(animationFrame);
      window.clearTimeout(closeTimerRef.current);
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    if (ready && dialogRef.current?.open) continueRef.current?.focus();
  }, [ready]);

  const continueToPortfolio = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute("data-finishing")) return;
    dialog.setAttribute("data-finishing", "");
    closeTimerRef.current = window.setTimeout(() => dialog.close(), 280);
  };

  return (
    <dialog ref={dialogRef} className="portfolio-intro" aria-labelledby="intro-title">
      <div className="intro-panel">
        <canvas ref={canvasRef} width={216} height={112} aria-hidden="true" />
        <div className="intro-controls">
          <p id="intro-title" aria-live="polite">{ready ? "Portfolio ready" : "Loading portfolio"}</p>
          {ready ? (
            <button ref={continueRef} type="button" onClick={continueToPortfolio}>Continue</button>
          ) : (
            <progress ref={progressRef} className="intro-progress" aria-labelledby="intro-title" max={introEnd} value={0} />
          )}
        </div>
      </div>
    </dialog>
  );
}


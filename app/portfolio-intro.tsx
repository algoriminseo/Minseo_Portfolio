"use client";

import { useEffect, useRef } from "react";

const skyline = [
  [0, 38, 15], [12, 24, 15], [24, 51, 18], [39, 39, 16], [52, 66, 18],
  [68, 46, 17], [84, 27, 17], [99, 42, 19], [115, 61, 16], [129, 39, 18],
  [146, 49, 17], [160, 67, 16], [174, 36, 18], [189, 48, 16], [201, 61, 17],
];

const courier = [
  "      PPPPP       ",
  "     PMMMMMP      ",
  "     PMTTTTP      ",
  "     PMPPTTP      ",
  "      PMMMP       ",
  "    OOPPPPO       ",
  "   OOOMMMPOO      ",
  "  OOPPMMMPOO      ",
  "   OPPMMMPTTTTT   ",
  "    PPMMMPTTTP    ",
  "     PMMMMPTP     ",
  "     PPMMPPP      ",
  "     PMPPMP       ",
  "     PMP PM       ",
  "    PMMP PMP      ",
  "    PPP  PPPP     ",
];

const colors: Record<string, string> = {
  P: "#22233f",
  M: "#6c79a3",
  T: "#90fce7",
  O: "#eea779",
};

function drawFrame(ctx: CanvasRenderingContext2D, elapsed: number) {
  ctx.fillStyle = "#0c1021";
  ctx.fillRect(0, 0, 216, 112);
  ctx.fillStyle = "#171a35";
  ctx.fillRect(0, 32, 216, 66);

  for (const [x, y, width] of skyline) {
    ctx.fillStyle = "#202747";
    ctx.fillRect(x, y - 3, 2, 4);
    ctx.fillRect(x, y, width, 94 - y);
    for (let row = y + 5; row < 87; row += 6) {
      for (let column = x + 3; column < x + width - 2; column += 4) {
        ctx.fillStyle = (column + row) % 7 > 3 ? "#427174" : "#403359";
        ctx.fillRect(column, row, 1, 2);
      }
    }
  }

  ctx.fillStyle = "#303859";
  ctx.fillRect(0, 92, 216, 2);
  ctx.fillStyle = "#101625";
  ctx.fillRect(0, 94, 216, 18);
  ctx.fillStyle = "#253d4b";
  ctx.fillRect(0, 104, 216, 1);

  const pulse = Math.max(0, Math.min(1, (elapsed - 500) / 1050));
  const lift = Math.round(Math.sin(pulse * Math.PI) * 12);
  const actorX = Math.min(83, Math.floor(51 + elapsed / 15));
  const actorY = 60 - lift;

  courier.forEach((line, y) => {
    Array.from(line).forEach((pixel, x) => {
      if (pixel === " ") return;
      ctx.fillStyle = colors[pixel];
      ctx.fillRect(actorX + x * 2, actorY + y * 2, 2, 2);
    });
  });

  if (pulse <= 0 || pulse >= 1) return;

  ctx.globalAlpha = 1 - pulse;
  for (let particle = 0; particle < 38; particle++) {
    const angle = particle * 2 * Math.PI / 38;
    const radius = 8 + pulse * (particle % 3 === 0 ? 68 : 53);
    const x = Math.round(actorX + 31 + Math.cos(angle) * radius);
    const y = Math.round(actorY + 16 + Math.sin(angle) * radius * .48);
    ctx.fillStyle = particle % 4 === 0 ? "#ffc38a" : "#82ffe8";
    ctx.fillRect(x, y, particle % 3 === 0 ? 4 : 2, 2);
  }
  ctx.fillStyle = "#a6ffef";
  ctx.fillRect(actorX + 28, actorY + 16, Math.ceil(54 * (1 - pulse)), 2);
  ctx.globalAlpha = 1;
}

export default function PortfolioIntro() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const context = canvasRef.current?.getContext("2d");
    if (!dialog?.showModal || !context || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationFrame = requestAnimationFrame(() => {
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
        drawFrame(context, now - start);
        animationFrame = requestAnimationFrame(animate);
      };

      drawFrame(context, 0);
      animationFrame = requestAnimationFrame(animate);
      closeTimer = window.setTimeout(() => dialog.close(), 1850);
    });
    let closeTimer: number | undefined;

    return () => {
      cancelAnimationFrame(animationFrame);
      window.clearTimeout(closeTimer);
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="portfolio-intro" aria-labelledby="intro-title">
      <canvas ref={canvasRef} width={216} height={112} aria-hidden="true" />
      <div className="intro-controls">
        <p id="intro-title">Loading portfolio</p>
        <button type="button" onClick={() => dialogRef.current?.close()}>Skip intro</button>
      </div>
    </dialog>
  );
}


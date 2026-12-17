"use client";

import { useEffect, useRef } from "react";

interface DataPacket {
  axis: "h" | "v";
  trackPos: number;
  pos: number;
  speed: number;
  length: number;
  isOrange: boolean;
}

/**
 * Architectural Dot-Matrix + Distributed Data-Stream background.
 * Crisp 36px engineering grid with smooth glowing blue & orange data packets
 * flowing along pipeline rails, plus subtle cursor illumination.
 */
export function BackgroundMotion() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: width * 0.5, y: height * 0.35, active: false };
    const GRID = 36;

    const makePacket = (axis: "h" | "v"): DataPacket => {
      const maxTracks = Math.max(4, Math.floor((axis === "h" ? height : width) / (GRID * 3)));
      const trackIdx = Math.floor(Math.random() * maxTracks);
      const trackPos = (trackIdx * 3 + 1.5) * GRID;
      const forward = Math.random() > 0.35;
      return {
        axis,
        trackPos,
        pos: Math.random() * (axis === "h" ? width : height),
        speed: (1.1 + Math.random() * 1.4) * (forward ? 1 : -1),
        length: 75 + Math.random() * 90,
        isOrange: Math.random() < 0.38,
      };
    };

    const packets: DataPacket[] = [
      ...Array.from({ length: 10 }, () => makePacket("h")),
      ...Array.from({ length: 8 }, () => makePacket("v")),
    ];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (reducedMotion) drawFrame(false);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural rail lines every 3 grid cells
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(96, 165, 250, 0.055)";
      for (let y = GRID * 1.5; y < height; y += GRID * 3) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let x = GRID * 1.5; x < width; x += GRID * 3) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // 2. Crisp dot matrix with pointer spotlight
      for (let x = GRID / 2; x < width; x += GRID) {
        for (let y = GRID / 2; y < height; y += GRID) {
          const dist = pointer.active ? Math.hypot(x - pointer.x, y - pointer.y) : Infinity;
          const near = dist < 210;
          const boost = near ? (1 - dist / 210) * 0.42 : 0;

          ctx.fillStyle = near
            ? `rgba(249, 115, 22, ${0.14 + boost})`
            : "rgba(147, 197, 253, 0.14)";
          ctx.beginPath();
          ctx.arc(x, y, near ? 1.5 : 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!animate) return;

      // 3. Flowing data packets along horizontal & vertical rails
      for (const p of packets) {
        p.pos += p.speed;
        const limit = p.axis === "h" ? width : height;
        if (p.speed > 0 && p.pos - p.length > limit) {
          p.pos = -p.length;
        } else if (p.speed < 0 && p.pos + p.length < 0) {
          p.pos = limit + p.length;
        }

        const tail = p.pos - Math.sign(p.speed) * p.length;
        const x1 = p.axis === "h" ? tail : p.trackPos;
        const y1 = p.axis === "h" ? p.trackPos : tail;
        const x2 = p.axis === "h" ? p.pos : p.trackPos;
        const y2 = p.axis === "h" ? p.trackPos : p.pos;

        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        const rgb = p.isOrange ? "249, 115, 22" : "56, 189, 248";
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.7, `rgba(${rgb}, 0.28)`);
        grad.addColorStop(1, `rgba(${rgb}, 0.72)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Crisp leading head dot
        ctx.fillStyle = p.isOrange ? "rgba(251, 146, 60, 0.85)" : "rgba(125, 211, 252, 0.85)";
        ctx.beginPath();
        ctx.arc(x2, y2, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    window.addEventListener("resize", onResize);
    if (!reducedMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
    }

    if (reducedMotion) {
      drawFrame(false);
    } else {
      const tick = () => {
        drawFrame(true);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useChristmasSeason } from "@/src/components/noel/season";

type Flake = { x: number; y: number; r: number; v: number; w: number; star: boolean };

/**
 * Neige de Noël : des flocons clairs tombent seulement en mode sombre (bouton lune/soleil).
 * Coupée hors période des fêtes et si le visiteur a demandé moins d'animations.
 */
export function Snowfall() {
  const season = useChristmasSeason();
  const [dark, setDark] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.dataset.theme === "dark");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  const running = season && dark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!running || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.round(width / 14) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 2.2,
        v: 0.3 + Math.random() * 0.7,
        w: Math.random() * Math.PI * 2,
        star: Math.random() < 0.3,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = "rgba(242, 239, 234, 0.75)";
      ctx.fillStyle = "rgba(242, 239, 234, 0.6)";
      ctx.lineWidth = 1;
      for (const f of flakes) {
        f.y += f.v;
        f.w += 0.012;
        f.x += Math.sin(f.w) * 0.35;
        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        ctx.beginPath();
        if (f.star) {
          const r = f.r + 1.6;
          for (let a = 0; a < 3; a++) {
            const angle = (a * Math.PI) / 3 + f.w * 0.3;
            ctx.moveTo(f.x - Math.cos(angle) * r, f.y - Math.sin(angle) * r);
            ctx.lineTo(f.x + Math.cos(angle) * r, f.y + Math.sin(angle) * r);
          }
          ctx.stroke();
        } else {
          ctx.arc(f.x, f.y, f.r * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [running]);

  if (!season) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`snowfall pointer-events-none fixed inset-0 z-30 h-full w-full ${running ? "is-on" : ""}`}
    />
  );
}

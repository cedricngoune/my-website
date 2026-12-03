"use client";

import { useEffect, useState } from "react";
import { CnBadge } from "@/src/components/grand/cn-badge";

/** Envoyé quand le rideau du chargement commence à remonter (le titre se décode alors). */
export const LOADER_DONE_EVENT = "loader-done";
export const LOADER_SEEN_KEY = "loader-seen";

/** Script lancé avant l'affichage : active l'écran de chargement à la première visite de la session. */
export const loaderInitScript = `try{if(!sessionStorage.getItem("${LOADER_SEEN_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.loading="active"}catch(e){}`;

const DRAW_MS = 2300; // cercle tracé, pastille remplie, CN visible
const CURTAIN_MS = 900; // rideau qui remonte

/**
 * Écran de chargement « Pastille » : un cercle fin se trace, se remplit et devient la pastille CN,
 * puis le rideau noir remonte. Une seule fois par session, jamais si le visiteur réduit les animations.
 */
export function PageLoader() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.loading !== "active") return;

    const startedAt = performance.now();
    let frame = 0;
    const count = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 1600);
      setPercent(Math.round((1 - Math.pow(1 - progress, 3)) * 100));
      if (progress < 1) frame = requestAnimationFrame(count);
    };
    frame = requestAnimationFrame(count);

    const leave = window.setTimeout(() => {
      root.dataset.loading = "leaving";
      try {
        sessionStorage.setItem(LOADER_SEEN_KEY, "true");
      } catch {}
      window.dispatchEvent(new Event(LOADER_DONE_EVENT));
    }, DRAW_MS);
    const end = window.setTimeout(() => {
      delete root.dataset.loading;
    }, DRAW_MS + CURTAIN_MS);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(leave);
      window.clearTimeout(end);
    };
  }, []);

  return (
    <div className="page-loader fixed inset-0 z-[60] flex-col items-center justify-center bg-[#111] text-[#e9e9e6]" aria-hidden="true">
      <div className="relative size-24">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(233,233,230,0.15)" strokeWidth="2" />
          <circle className="loader-ring" cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength={1} />
        </svg>
        <CnBadge className="loader-badge absolute left-[10%] top-[10%] size-[80%]" />
      </div>
      <p className="mt-5 font-mono text-[11px] tracking-[0.14em] text-[rgba(233,233,230,0.6)] tabular-nums">
        {String(percent).padStart(3, "0")}
      </p>
    </div>
  );
}

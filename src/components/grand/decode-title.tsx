"use client";

import { useEffect, useRef } from "react";
import { splitTitle } from "@/src/components/grand/ui";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@*+=<>/\\ЖΣΞλ";
const START_DELAY = 100; // ms avant la première lettre
const LETTER_STAGGER = 45; // ms entre deux lettres
const SCRAMBLE_DURATION = 380; // ms de brouillage par lettre
const SWAP_INTERVAL = 55; // ms entre deux caractères aléatoires

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/**
 * Titre de l'accueil façon « Matrix » : chaque lettre défile en caractères aléatoires
 * puis se fige sur la bonne, de gauche à droite, ligne après ligne.
 * Chaque lettre garde la largeur de la lettre finale, donc le titre ne bouge pas.
 * Sans JavaScript ou avec les animations réduites, le titre s'affiche directement.
 */
export function DecodeTitle({ lines, className = "" }: { lines: readonly string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = ref.current;
    if (!title) return;
    const letters = [...title.querySelectorAll<HTMLElement>(".decode-char")].filter((el) => el.dataset.char !== " ");
    const glyphOf = (el: HTMLElement) => el.querySelector<HTMLElement>(".decode-glyph")!;
    const settle = (el: HTMLElement) => {
      el.classList.remove("is-scrambling");
      glyphOf(el).textContent = el.dataset.char ?? "";
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      letters.forEach(settle);
      title.classList.remove("decode-pending");
      return;
    }

    letters.forEach((el) => (glyphOf(el).textContent = ""));
    title.classList.remove("decode-pending");

    let startedAt = performance.now();
    let lastSwap = 0;
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const swap = now - lastSwap > SWAP_INTERVAL;
      if (swap) lastSwap = now;
      let done = true;
      letters.forEach((el, index) => {
        const start = START_DELAY + index * LETTER_STAGGER;
        if (elapsed < start) return void (done = false);
        if (elapsed >= start + SCRAMBLE_DURATION) {
          if (el.classList.contains("is-scrambling") || !glyphOf(el).textContent) settle(el);
          return;
        }
        done = false;
        el.classList.add("is-scrambling");
        if (swap || !glyphOf(el).textContent) glyphOf(el).textContent = randomGlyph();
      });
      if (!done) frame = requestAnimationFrame(tick);
    };
    /* Pendant l'écran de chargement, le décodage attend que le rideau remonte */
    const start = () => {
      startedAt = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const waitsForLoader = document.documentElement.dataset.loading === "active";
    if (waitsForLoader) window.addEventListener("loader-done", start, { once: true });
    else start();

    return () => {
      window.removeEventListener("loader-done", start);
      cancelAnimationFrame(frame);
      letters.forEach(settle);
    };
  }, []);

  return (
    <h1 ref={ref} className={`${className || splitTitle} decode-pending`} aria-label={lines.join(" ")}>
      {lines.map((line, lineIndex) => (
        <span key={line} aria-hidden="true" className={`whitespace-nowrap ${lineIndex === 1 ? "self-end" : ""}`}>
          {[...line].map((char, charIndex) => (
            <span key={charIndex} className="decode-char" data-char={char}>
              <span className="decode-final">{char === " " ? " " : char}</span>
              <span className="decode-glyph">{char === " " ? "" : char}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

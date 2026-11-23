"use client";

import { useEffect, useState } from "react";

const TYPE_DELAY = 55; // ms par lettre écrite
const ERASE_DELAY = 28; // ms par lettre effacée
const HOLD_DELAY = 1600; // pause une fois la phrase écrite
const GAP_DELAY = 300; // pause une fois la phrase effacée

/**
 * Accroche animée : le préfixe reste fixe, les phrases s'écrivent
 * lettre par lettre puis s'effacent, en boucle.
 */
export function TypedPhrases({ prefix, phrases }: { prefix: string; phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [erasing, setErasing] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reducedMotion || phrases.length === 0) return;
    const phrase = phrases[index] ?? "";

    let delay = erasing ? ERASE_DELAY : TYPE_DELAY;
    let next: () => void;

    if (!erasing && length < phrase.length) next = () => setLength(length + 1);
    else if (!erasing) {
      delay = HOLD_DELAY;
      next = () => setErasing(true);
    } else if (length > 0) next = () => setLength(length - 1);
    else {
      delay = GAP_DELAY;
      next = () => {
        setErasing(false);
        setIndex((index + 1) % phrases.length);
      };
    }

    const timer = setTimeout(next, delay);
    return () => clearTimeout(timer);
  }, [index, length, erasing, phrases, reducedMotion]);

  const typed = reducedMotion ? phrases[0] : (phrases[index] ?? "").slice(0, length);

  return (
    <p className="min-h-[2.6em] text-[clamp(22px,2.2vw,30px)] font-medium leading-snug">
      {/* Les lecteurs d'écran lisent une version fixe plutôt que chaque lettre */}
      <span className="sr-only">
        {prefix} {phrases.join(" ")}
      </span>
      <span aria-hidden="true">
        {prefix} <strong className="font-extrabold">{typed}</strong>
        <span className="typing-caret ml-0.5 font-light">|</span>
      </span>
    </p>
  );
}

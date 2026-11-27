"use client";

import { useEffect, useState } from "react";

const VISIBLE_UNTIL = 40; // px défilés avant de masquer l'indication

/** « Défiler ↓ » : visible seulement tout en haut de la page, disparaît dès qu'on commence à défiler. */
export function ScrollHint() {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const update = () => setIsAtTop(window.scrollY < VISIBLE_UNTIL);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#projets"
      aria-hidden={!isAtTop}
      tabIndex={isAtTop ? undefined : -1}
      className={`transition-opacity duration-300 md:text-right ${isAtTop ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      Défiler ↓
    </a>
  );
}

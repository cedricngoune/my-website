import type React from "react";

type Trigger = "load" | "scroll";

const drawClass = (trigger: Trigger) => (trigger === "load" ? "draw-line" : "sd-draw");

/**
 * Cercle tracé à la main autour d'un mot ou d'un titre.
 * « load » : se dessine au chargement ; « scroll » : se dessine quand il arrive à l'écran.
 */
export function HandCircle({
  children,
  trigger = "scroll",
  delay = 0,
  padX = 6,
  padY = 14,
}: {
  children: React.ReactNode;
  trigger?: Trigger;
  delay?: number;
  /** Débord du cercle autour du texte, en % de sa largeur et de sa hauteur */
  padX?: number;
  padY?: number;
}) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 140"
        preserveAspectRatio="none"
        className="pointer-events-none absolute overflow-visible"
        style={{ left: `-${padX}%`, top: `-${padY}%`, width: `${100 + 2 * padX}%`, height: `${100 + 2 * padY}%` }}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      >
        <path
          className={drawClass(trigger)}
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          style={{ "--draw-delay": `${delay}s` } as React.CSSProperties}
          d="M220 8C110 2 10 22 6 66c-4 46 110 68 222 66 112-2 172-26 168-66C392 22 300 4 190 12"
        />
      </svg>
    </span>
  );
}

/** Double soulignement à main levée, dessiné au chargement. */
export function HandUnderline({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-3.5 -left-1 h-[18px] w-[calc(100%+8px)] overflow-visible"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      >
        <path
          className="draw-line"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          style={{ "--draw-delay": `${delay}s` } as React.CSSProperties}
          d="M2 12C60 4 140 3 298 9"
        />
        <path
          className="draw-line"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          style={{ "--draw-delay": `${delay + 0.4}s`, animationDuration: "0.6s" } as React.CSSProperties}
          d="M30 17c70-6 150-7 230-4"
        />
      </svg>
    </span>
  );
}

/** Flèche dessinée à la main, tracée au scroll. */
export function HandArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 70"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="sd-draw" pathLength={1} d="M4 10c30 2 64 14 92 30 14 8 28 16 44 20M128 48l12 12-16 4" />
    </svg>
  );
}

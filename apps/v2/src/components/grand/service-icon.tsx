import type React from "react";

/**
 * Illustrations au trait des services. Elles se dessinent en arrivant à l'écran (sd-draw)
 * et chacune a son petit mouvement au survol de sa ligne (voir .service-row dans globals.css).
 */
const icons: Record<string, React.ReactNode> = {
  creation: (
    <>
      <rect className="sd-draw" pathLength={1} x="8" y="12" width="48" height="38" rx="3" />
      <path className="sd-draw" pathLength={1} d="M8 20h48" />
      <g className="ill-plus">
        <path className="sd-draw" pathLength={1} d="M32 28v14M25 35h14" />
      </g>
    </>
  ),
  refonte: (
    <>
      <rect className="sd-draw" pathLength={1} x="8" y="12" width="48" height="38" rx="3" />
      <path className="sd-draw" pathLength={1} d="M8 20h48" />
      <g className="ill-arrows">
        <path className="sd-draw" pathLength={1} d="M24 36a8 8 0 0 1 14-5M38 27v4h-4M40 36a8 8 0 0 1-14 5M26 45v-4h4" />
      </g>
    </>
  ),
  maintenance: (
    <g className="ill-gear">
      <circle className="sd-draw" pathLength={1} cx="32" cy="32" r="8" />
      <path
        className="sd-draw"
        pathLength={1}
        d="M32 14v6M32 44v6M14 32h6M44 32h6M19.3 19.3l4.2 4.2M40.5 40.5l4.2 4.2M19.3 44.7l4.2-4.2M40.5 23.5l4.2-4.2"
      />
    </g>
  ),
  bugs: (
    <>
      <ellipse className="sd-draw" pathLength={1} cx="32" cy="37" rx="10" ry="13" />
      <path
        className="sd-draw"
        pathLength={1}
        d="M26 26a6 6 0 0 1 12 0M32 25v25M22 34h-8M42 34h8M22 44l-7 4M42 44l7 4M23 28l-6-4M41 28l6-4"
      />
      <path className="ill-strike" pathLength={1} strokeWidth={2} d="M10 54 54 10" />
    </>
  ),
  fonctionnalites: (
    <>
      <g className="ill-top">
        <path className="sd-draw" pathLength={1} d="M32 12 52 22 32 32 12 22Z" />
      </g>
      <path className="sd-draw" pathLength={1} d="M12 32l20 10 20-10" />
      <path className="sd-draw" pathLength={1} d="M12 42l20 10 20-10" />
    </>
  ),
};

export function ServiceIcon({ id }: { id: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="size-11 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[id]}
    </svg>
  );
}

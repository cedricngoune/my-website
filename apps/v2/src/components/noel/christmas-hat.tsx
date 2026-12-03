"use client";

import { useChristmasSeason } from "@/src/components/noel/season";

/**
 * Bonnet de Noël posé sur la pastille CN de l'en-tête.
 * Calque à part, hors du mode « différence » de l'en-tête, pour garder le rouge.
 */
export function ChristmasHat({ scrolled = false }: { scrolled?: boolean }) {
  const season = useChristmasSeason();
  if (!season) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
    >
      <div className="mx-auto w-full max-w-360 px-6 py-6 md:px-12">
        <div className={`header-badge relative size-10 md:size-11${scrolled ? " is-scrolled" : ""}`}>
          <svg
            viewBox="0 0 46 38"
            className="christmas-hat absolute -top-4.25 left-2.25 w-9 md:-top-4.5 md:left-2.5 md:w-9.75"
          >
            <path
              d="M3 28 C8 13 18 4 31 6 C36 7 39 12 40 18"
              fill="#b8332a"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M12 16 C17 12 23 10 29 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <rect
              x="1"
              y="26"
              width="38"
              height="7.5"
              rx="3.75"
              fill="#f7f5f0"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle
              className="christmas-hat-pompom"
              cx="40.5"
              cy="20"
              r="3.8"
              fill="#f7f5f0"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

"use client";

import { labels, type Lang } from "@portfolio/content/src/labels";
import { useChristmasSeason } from "@/src/components/noel/season";

export function GiftReward({ lang = "fr" }: { lang?: Lang }) {
  const t = labels[lang].gift;
  const season = useChristmasSeason();
  if (!season) return null;

  return (
    <div className="gift-reward flex flex-wrap items-center gap-5">
      <svg
        viewBox="0 0 110 116"
        className="h-26 w-24.5 shrink-0 overflow-visible"
        aria-hidden="true"
      >
        <g className="gift-lid">
          <path
            className="gift-line"
            d="M14 44 C30 43 80 43 96 44 L97 58 C80 59 30 59 13 58 Z"
          />
          <path
            className="gift-ribbon"
            d="M55 44 C54 40 46 28 36 26 C28 25 28 35 36 38 C42 40 50 42 55 44 C60 42 68 40 74 38 C82 35 82 25 74 26 C64 28 56 40 55 44"
          />
          <path className="gift-ribbon" d="M55 44 L55 58" />
        </g>
        <path
          className="gift-line"
          d="M19 58 L20 106 C40 107 70 107 90 106 L91 58"
        />
        <path className="gift-ribbon" d="M55 58 L55 106" />
        <path className="gift-spark" d="M30 14 L30 22 M26 18 L34 18" />
        <path className="gift-spark" d="M84 10 L84 16 M81 13 L87 13" />
        <path className="gift-spark" d="M98 30 L98 35 M95.5 32.5 L100.5 32.5" />
      </svg>
      <div className="flex flex-col gap-1.5">
        <p className="relative self-start text-[clamp(22px,2.6vw,30px)] font-black uppercase leading-none tracking-[-0.01em]">
          {t.title}
          <svg
            viewBox="0 0 200 14"
            preserveAspectRatio="none"
            className="absolute -bottom-2.5 -left-2 h-3.5 w-[calc(100%+16px)] overflow-visible"
            aria-hidden="true"
          >
            <path
              className="gift-underline"
              d="M2 9 C50 3 120 3 198 7 C140 8 80 11 40 12"
            />
          </svg>
        </p>
        <p className="max-w-[34ch] text-[15px] text-ink-muted">
          {t.text}
        </p>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

/** Une petite phrase à la fois sous le nom, qui change toutes les quelques secondes. */
export function HeaderTips({ tips }: { tips: readonly string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % tips.length), 6000);
    return () => window.clearInterval(timer);
  }, [tips.length]);

  return (
    <p className="flex max-w-[min(78vw,420px)] items-baseline gap-2 text-[11px] lowercase tracking-[0.04em] md:text-[12px]">
      <span className="shrink-0 font-mono opacity-60">Tips :</span>
      <span className="relative block h-[2.8em] min-w-0 flex-1 overflow-hidden leading-[1.4] sm:h-[1.4em]">
        <span key={index} className="tip-line block sm:truncate">
          {tips[index]}
        </span>
      </span>
      <span className="sr-only" aria-live="off">
        {tips.join(" · ")}
      </span>
    </p>
  );
}

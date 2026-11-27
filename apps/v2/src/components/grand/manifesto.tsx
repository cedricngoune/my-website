"use client";

import { useScrollProgress } from "@/src/components/grand/use-scroll-progress";

/** Grande phrase dont les mots s'allument en descendant et s'éteignent en remontant. */
export function Manifesto({ text }: { text: string }) {
  const [ref, progress] = useScrollProgress<HTMLParagraphElement>();
  const words = text.split(" ");
  const lit = Math.round(progress * words.length);

  return (
    <section aria-label="Ma façon de travailler" className="flex min-h-svh items-center justify-center px-6 py-30 md:px-12 md:py-40" data-reveal>
      <p
        ref={ref}
        className="max-w-[980px] text-center text-[clamp(28px,3.4vw,48px)] uppercase leading-[1.2] tracking-[-0.01em]"
      >
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className={`transition-colors duration-300 ${index < lit ? "text-ink" : "text-ink-dim"}`}
            >
              {word}{" "}
            </span>
          ))}
        </span>
      </p>
    </section>
  );
}

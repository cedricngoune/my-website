"use client";

import { useState } from "react";
import { ProjectPreview } from "@/src/components/grand/project-preview";

export type Work = {
  name: string;
  category: string;
  status: string;
  description: string;
  url: string;
  /** Capture d'écran dans public/previews (absente : aperçu en direct) */
  image?: string;
};

/** Un projet à la fois : nom et description à gauche, grand aperçu à droite, onglets en bas. */
export function ProjectsShowcase({ works }: { works: Work[] }) {
  const [current, setCurrent] = useState(0);
  const work = works[current] ?? works[0];
  if (!work) return null;
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <>
      <p className="-mt-6 ml-[84px] text-xs uppercase tracking-[0.14em]" aria-live="polite">
        {pad(current + 1)} / {pad(works.length)}
      </p>

      <div className="grid flex-1 items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
        <div className="flex flex-col gap-6">
          <h3 className="text-[clamp(40px,5vw,72px)] font-medium uppercase leading-[0.95] tracking-[-0.03em]">
            {work.name}
          </h3>
          <p className="text-xs uppercase tracking-[0.14em] text-ink-muted">
            {work.category} · {work.status}
          </p>
          <p className="max-w-[440px] text-lg leading-relaxed">{work.description}</p>
          <a
            href={work.url}
            target="_blank"
            rel="noopener"
            className="group self-start border-b border-ink pb-1.5 text-[13px] uppercase tracking-[0.14em]"
          >
            Voir le projet{" "}
            <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1.5">
              →
            </span>
          </a>
        </div>
        {/* Toutes les captures sont posées l'une sur l'autre : elles se chargent ensemble
            à l'approche de la section, et changer d'onglet est instantané. */}
        <div className="relative aspect-16/10">
          {works.map((item, index) => (
            <ProjectPreview
              key={item.url}
              name={item.name}
              url={item.url}
              image={item.image}
              active={index === current}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${works.length}, minmax(0, 1fr))` }}>
        {works.map((item, index) => {
          const isCurrent = index === current;
          return (
            <button
              key={item.name}
              type="button"
              aria-pressed={isCurrent}
              onClick={() => setCurrent(index)}
              className={`border-t-2 pt-4 text-left text-[13px] uppercase tracking-[0.14em] transition-colors ${
                isCurrent ? "border-ink text-ink" : "border-rule text-ink-muted hover:text-ink"
              }`}
            >
              <span className="mr-3 text-ink-soft">{pad(index + 1)}</span>
              {item.name}
            </button>
          );
        })}
      </div>
    </>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";

export type CareerMission = {
  company: string;
  initials: string;
  /** Chemin public du logo (ex. /logos/hermes.svg), absent si le fichier n'existe pas */
  logoSrc?: string;
  period: string;
  role: string;
  summary: string;
  stack: string[];
};

/**
 * « Où j'ai bossé » : les entreprises en grand, un clic affiche la mission.
 */
export function CareerPicker({ missions }: { missions: CareerMission[] }) {
  const [selected, setSelected] = useState(0);
  const mission = missions[selected] ?? missions[0];
  if (!mission) return null;

  return (
    <>
      <div className="flex flex-col border-t border-ink">
        {missions.map((item, index) => {
          const isSelected = index === selected;
          return (
            <button
              key={item.company}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelected(index)}
              className={`flex w-full cursor-pointer items-baseline justify-between gap-6 border-b border-rule py-5 text-left transition-colors ${
                isSelected ? "text-ink" : "text-[#8a8a8a] hover:text-ink-muted"
              }`}
            >
              <span className="min-w-0 font-display text-[clamp(22px,4.4vw,64px)] font-black uppercase leading-none tracking-[-0.03em] [font-stretch:125%]">
                {item.company}
              </span>
              <span className="shrink-0 text-right text-sm text-ink-muted sm:text-base">{item.period}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-stretch gap-8" aria-live="polite">
        <div className="flex min-h-70 min-w-0 flex-[1_1_260px] flex-col justify-between rounded-3xl bg-ink p-7 text-paper">
          <div className="flex justify-between gap-3 text-[15px] text-ink-soft">
            <span>{mission.period}</span>
            <span className="text-right">{mission.role}</span>
          </div>
          {mission.logoSrc ? (
            <Image
              src={mission.logoSrc}
              alt={`Logo ${mission.company}`}
              width={320}
              height={128}
              unoptimized={mission.logoSrc.endsWith(".svg")}
              className="h-20 w-auto max-w-[85%] self-start object-contain object-left brightness-0 invert"
            />
          ) : (
            <span className="font-display text-8xl font-black leading-none tracking-[-0.05em] [font-stretch:125%]">
              {mission.initials}
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-[2_1_420px] flex-col justify-center gap-4.5">
          <h3 className="text-[32px] font-bold leading-tight">{mission.company}</h3>
          <p className="text-[19px] leading-relaxed text-[#3a3a3a]">{mission.summary}</p>
          <ul className="flex flex-wrap gap-2" aria-label="Technos utilisées">
            {mission.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-ink-soft px-3.5 py-1.5 text-sm">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

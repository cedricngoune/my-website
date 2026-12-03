import { labels, type Lang } from "@portfolio/content/src/labels";
import { ProjectPreview } from "@/src/components/grand/project-preview";

export type Work = {
  name: string;
  category: string;
  status: string;
  description: string;
  url: string;
};

/**
 * Les projets en grandes cartes sur deux colonnes, la seconde décalée vers le bas.
 * Chaque carte monte et grandit dans son cadre en arrivant à l'écran.
 */
export function ProjectsGrid({ works, lang = "fr" }: { works: Work[]; lang?: Lang }) {
  const t = labels[lang];
  return (
    <div className="grid gap-x-[clamp(24px,4vw,56px)] gap-y-16 md:grid-cols-2 md:gap-y-20">
      {works.map((work, index) => (
        <article key={work.url} className={`sd-rise flex flex-col gap-5 ${index % 2 === 1 ? "md:mt-48" : ""}`}>
          <div className="sd-grow overflow-hidden rounded-[28px]">
            <ProjectPreview
              name={work.name}
              url={work.url}
              linkLabel={t.viewProject(work.name)}
              previewTitle={t.previewOf(work.name)}
            />
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-avenir text-[clamp(24px,2.6vw,36px)] font-medium uppercase leading-tight tracking-[-0.02em]">
              {work.name}
            </h3>
            <p className="text-xs uppercase tracking-[0.12em] text-ink-muted">
              {work.category} · {work.status}
            </p>
          </div>
          <p className="max-w-[520px] font-avenir text-[17px] leading-relaxed text-ink-muted">{work.description}</p>
        </article>
      ))}
    </div>
  );
}
